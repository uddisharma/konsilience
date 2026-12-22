import { isDbConfigured } from "@/lib/server/db";
import { unsubscribeByToken } from "@/lib/server/leads";
import { escapeHtml } from "@/lib/server/mailer";

// The unsubscribe link in lead emails. Opening the link shows a button (so mail scanners that
// open links don't unsubscribe anyone); the button, and mail apps' one-click unsubscribe, POST here.

export const dynamic = "force-dynamic";

const page = (body: string, status = 200) =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Unsubscribe | Konsilience</title></head>
<body style="font-family:Arial,sans-serif;max-width:480px;margin:64px auto;padding:0 20px;color:#111;line-height:1.5">${body}</body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } },
  );

export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("token") ?? "";
  if (!token) return page("<p>This unsubscribe link is not complete.</p>", 400);
  return page(`<h1 style="font-size:22px">Stop training emails?</h1>
<p>You won't get any more follow-up emails or WhatsApp messages about our training batches.</p>
<form method="post"><input type="hidden" name="token" value="${escapeHtml(token)}">
<button type="submit" style="background:#111;color:#fff;border:0;padding:12px 20px;border-radius:8px;font-size:15px;cursor:pointer">Unsubscribe</button></form>`);
}

export async function POST(req: Request) {
  const url = new URL(req.url);
  const form = await req.formData().catch(() => null);
  // One-click unsubscribe (RFC 8058) posts to the link itself, so the token is in the query.
  const token = String(form?.get("token") ?? "") || url.searchParams.get("token") || "";
  if (!isDbConfigured()) return page("<p>Something went wrong. Please reply to our email with \"unsubscribe\".</p>", 503);
  try {
    const ok = await unsubscribeByToken(token);
    if (!ok) return page("<p>This unsubscribe link is not valid. Please reply to our email with \"unsubscribe\".</p>", 404);
  } catch (err) {
    console.error("[leads] unsubscribe failed", err);
    return page("<p>Something went wrong. Please reply to our email with \"unsubscribe\".</p>", 500);
  }
  return page(`<h1 style="font-size:22px">You're unsubscribed</h1><p>You won't get any more follow-up messages from us. Changed your mind? Just reply to any of our emails.</p>`);
}
