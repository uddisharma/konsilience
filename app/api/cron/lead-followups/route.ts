import { timingSafeEqual } from "node:crypto";
import { isDbConfigured } from "@/lib/server/db";
import { runFollowUps } from "@/lib/server/leadMessages";

// Sends the day-2, day-5 and "seats closing" follow-ups to training candidates (see lib/server/leadMessages.ts).
// Vercel Cron calls this once a day (vercel.json) with "Authorization: Bearer <CRON_SECRET>".

export const dynamic = "force-dynamic";
// Sending runs one lead at a time; give it room.
export const maxDuration = 300;

const plain = (message: string, status: number) => Response.json({ ok: status < 400, message }, { status });

function authorized(header: string | null, secret: string): boolean {
  const expected = Buffer.from(`Bearer ${secret}`);
  const given = Buffer.from(header ?? "");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return plain("CRON_SECRET is not set.", 503);
  if (!authorized(req.headers.get("authorization"), secret)) return plain("Unauthorized.", 401);
  if (!isDbConfigured()) return plain("MONGODB_URI is not set.", 503);
  try {
    const sent = await runFollowUps();
    console.info("[cron] lead follow-ups", sent);
    return Response.json({ ok: true, ...sent });
  } catch (err) {
    console.error("[cron] lead follow-ups failed", err);
    return plain("Follow-ups failed. See the server log.", 500);
  }
}
