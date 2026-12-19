import { ATTRIBUTION_ROWS, clientIp, fieldReader, isEmail, passesTurnstile, rateLimited } from "@/lib/server/formGuard";
import { createZohoLead, isZohoConfigured, ZohoNotConnectedError } from "@/lib/server/zoho";

// Creates a Zoho CRM lead from a website form post (same fields and spam checks as /api/contact) and
// waits for Zoho's answer. The site's own forms post to /api/contact, which also emails the sales inbox
// and creates the Zoho lead itself, so a form must use one endpoint or the other, not both.

const bad = (error: string, status = 400): Response => Response.json({ ok: false, error }, { status });

// Submitted fields listed in the lead's description; the rest have their own Zoho field.
const DETAIL_ROWS: readonly [string, string][] = [["Budget", "budget"], ["Project", "project"], ["Page", "source"], ...ATTRIBUTION_ROWS];

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (rateLimited(ip)) return bad("Too many submissions. Please try again in a few minutes.", 429);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return bad("Invalid form submission.");
  }
  const get = fieldReader(form);

  // Honeypot: real users never fill this hidden field, bots usually do. Pretend success.
  if (get("website")) return Response.json({ ok: true });
  if (!(await passesTurnstile(get("cf-turnstile-response"), ip))) {
    return bad("We couldn't verify you're not a bot. Please wait a moment and submit again.", 403);
  }

  const name = get("name");
  const email = get("email");
  if (!name) return bad("Please fill in your name.");
  if (!isEmail(email)) return bad("Please enter a valid email address.");
  if (!isZohoConfigured()) {
    console.error("[zoho] ZOHO_CLIENT and ZOHO_SECRET are not set");
    return bad("This form is temporarily unavailable.", 503);
  }

  try {
    await createZohoLead({
      formLabel: "Website form",
      name,
      email,
      phone: get("phone"),
      company: get("company"),
      jobTitle: get("designation"),
      website: get("site_url"),
      details: DETAIL_ROWS.map(([label, key]) => [label, get(key)] as const),
    });
  } catch (err) {
    console.error("[zoho] could not create lead", err);
    return bad("We couldn't save your details right now. Please try again later.", err instanceof ZohoNotConnectedError ? 503 : 502);
  }
  return Response.json({ ok: true }, { status: 201 });
}
