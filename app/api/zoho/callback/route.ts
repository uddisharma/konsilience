import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { requireAdmin } from "@/lib/server/auth";
import { HttpError } from "@/lib/server/http";
import { authorizeUrl, connectZoho, isZohoConfigured } from "@/lib/server/zoho";

// Connects the site to Zoho CRM. Signed-in admins only.
//   1. Opened directly, it redirects to Zoho's consent page.
//   2. Zoho redirects back here with ?code=..., which is exchanged for tokens and saved.
// This exact URL must be listed as an Authorized Redirect URI in the Zoho API console.

const PATH = "/api/zoho/callback";
const STATE_COOKIE = "ks_zoho_state";
const STATE_BYTES = 32;
const STATE_MAX_AGE_SECONDS = 600;

const plain = (message: string, status = 200) =>
  new Response(message, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });

export async function GET(req: Request) {
  let adminName: string;
  try {
    adminName = (await requireAdmin(req)).name;
  } catch (err) {
    if (err instanceof HttpError) return plain(`Sign in at /admin first, then open ${PATH} again.`, err.status);
    console.error("[zoho] admin check failed", err);
    return plain("Could not check your admin session. See the server log.", 500);
  }
  if (!isZohoConfigured()) return plain("ZOHO_CLIENT and ZOHO_SECRET are not set.", 503);

  const { origin, searchParams } = new URL(req.url);
  const redirectUri = `${origin}${PATH}`;
  const jar = await cookies();
  const code = searchParams.get("code");
  const error = searchParams.get("error");

  if (error) return plain(`Zoho did not authorize the connection: ${error}`, 400);

  try {
    if (!code) {
      const state = randomBytes(STATE_BYTES).toString("base64url");
      const location = authorizeUrl(redirectUri, state);
      jar.set(STATE_COOKIE, state, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: PATH,
        maxAge: STATE_MAX_AGE_SECONDS,
      });
      return new Response(null, { status: 302, headers: { Location: location, "Cache-Control": "no-store" } });
    }

    // The state proves this redirect belongs to a connection this browser started.
    const expected = jar.get(STATE_COOKIE)?.value;
    jar.delete({ name: STATE_COOKIE, path: PATH });
    if (!expected || searchParams.get("state") !== expected) {
      return plain(`This connection request expired or is not valid. Open ${PATH} to start again.`, 400);
    }
    await connectZoho({ code, redirectUri, accountsServer: searchParams.get("accounts-server"), adminName });
    return plain("Zoho CRM is connected. New website leads will be created in Zoho. You can close this tab.");
  } catch (err) {
    console.error("[zoho] connection failed", err);
    return plain(`Could not connect to Zoho. See the server log, then open ${PATH} to try again.`, 502);
  }
}
