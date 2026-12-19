import "server-only";

/* Spam protection and validation shared by the public form routes (/api/contact and /api/zoho/lead). */

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/**
 * Cloudflare Turnstile check. Fails open (allows) when the secret is not configured or Cloudflare
 * cannot be reached, so a missing env var or an outage never blocks real leads; the honeypot and
 * rate limit still apply in that case.
 */
export async function passesTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.warn("[forms] TURNSTILE_SECRET_KEY is not set: spam check skipped");
    return true;
  }
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token, ...(ip === "unknown" ? {} : { remoteip: ip }) });
  try {
    const res = await fetch(TURNSTILE_VERIFY_URL, { method: "POST", body });
    const result = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!result.success) console.warn("[forms] Turnstile rejected a submission", result["error-codes"]);
    return result.success === true;
  } catch (err) {
    console.error("[forms] Turnstile verification unavailable, allowing submission", err);
    return true;
  }
}

// Best-effort in-memory rate limit: RATE_LIMIT_MAX submissions per IP per window (per server instance).
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MINUTES = 10;
const MS_PER_MINUTE = 60_000;
const WINDOW_MS = RATE_LIMIT_WINDOW_MINUTES * MS_PER_MINUTE;
const hits = new Map<string, number[]>();
export function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT_MAX;
}

export const clientIp = (request: Request): string => request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

// Basic email shape check: "ana@acme.co" matches; "ana@acme", "ana acme@x.io" and "@x.io" do not.
// Tester: https://regex101.com/?regex=%5E%5B%5E%5Cs%40%5D%2B%40%5B%5E%5Cs%40%5D%2B%5C.%5B%5E%5Cs%40%5D%2B%24&testString=ana%40acme.co
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isEmail = (s: string): boolean => EMAIL_RE.test(s);

// Longest value kept from any single form field.
const MAX_FIELD_CHARS = 5000;
export const fieldReader =
  (form: FormData) =>
  (key: string): string =>
    String(form.get(key) ?? "").trim().slice(0, MAX_FIELD_CHARS);

// Lead-source fields sent by lib/submitForm.ts, shown at the end of every notification email and CRM record.
export const ATTRIBUTION_ROWS: readonly [string, string][] = [
  ["UTM source", "utm_source"],
  ["UTM medium", "utm_medium"],
  ["UTM campaign", "utm_campaign"],
  ["UTM term", "utm_term"],
  ["UTM content", "utm_content"],
  ["Google Ads click ID", "gclid"],
  ["Landing page", "landing_page"],
  ["Referrer", "referrer"],
];
