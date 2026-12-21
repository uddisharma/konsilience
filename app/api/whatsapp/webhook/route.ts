import { createHmac, timingSafeEqual } from "node:crypto";
import { isDbConfigured } from "@/lib/server/db";
import { unsubscribeByPhone } from "@/lib/server/leads";

// Meta's WhatsApp webhook. Register https://www.konsilience.tech/api/whatsapp/webhook in the Meta app
// (WhatsApp > Configuration) with WHATSAPP_VERIFY_TOKEN, and subscribe to "messages".
// When someone replies STOP (or taps a "Stop promotions" button), their follow-ups stop.
// Every POST is checked against WHATSAPP_APP_SECRET, so only Meta can call it.

export const dynamic = "force-dynamic";

// Replies that mean "stop messaging me", compared in upper case after trimming.
const STOP_WORDS: ReadonlySet<string> = new Set(["STOP", "UNSUBSCRIBE", "STOP PROMOTIONS", "CANCEL", "OPT OUT"]);

type Message = { from?: string; type?: string; text?: { body?: string }; button?: { text?: string; payload?: string } };
type Payload = { entry?: { changes?: { value?: { messages?: Message[] } }[] }[] };

// Meta verifies the webhook once by sending back the challenge.
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const token = process.env.WHATSAPP_VERIFY_TOKEN;
  if (token && params.get("hub.mode") === "subscribe" && params.get("hub.verify_token") === token) {
    return new Response(params.get("hub.challenge") ?? "", { headers: { "Content-Type": "text/plain" } });
  }
  return new Response("Forbidden", { status: 403 });
}

function signatureValid(raw: string, header: string | null, secret: string): boolean {
  if (!header?.startsWith("sha256=")) return false;
  const expected = Buffer.from(`sha256=${createHmac("sha256", secret).update(raw).digest("hex")}`);
  const given = Buffer.from(header);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

const wantsToStop = (m: Message): boolean =>
  [m.text?.body, m.button?.text, m.button?.payload].some((t) => !!t && STOP_WORDS.has(t.trim().toUpperCase()));

export async function POST(req: Request) {
  const secret = process.env.WHATSAPP_APP_SECRET;
  if (!secret) return new Response("Not configured", { status: 503 });
  const raw = await req.text();
  if (!signatureValid(raw, req.headers.get("x-hub-signature-256"), secret)) return new Response("Bad signature", { status: 401 });

  let payload: Payload;
  try {
    payload = JSON.parse(raw) as Payload;
  } catch {
    return new Response("Bad JSON", { status: 400 });
  }
  const stoppers = (payload.entry ?? [])
    .flatMap((e) => e.changes ?? [])
    .flatMap((c) => c.value?.messages ?? [])
    .filter(wantsToStop)
    .map((m) => (m.from ?? "").replace(/\D/g, ""))
    .filter(Boolean);

  if (stoppers.length && isDbConfigured()) {
    try {
      for (const phone of new Set(stoppers)) await unsubscribeByPhone(phone);
    } catch (err) {
      // A non-200 makes Meta retry the delivery later.
      console.error("[whatsapp] could not record STOP", err);
      return new Response("Retry", { status: 500 });
    }
  }
  // Meta needs a 200 quickly, or it keeps retrying.
  return new Response("OK");
}
