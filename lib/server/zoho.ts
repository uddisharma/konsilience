import "server-only";
import { getDb } from "./db";

/*
 * Zoho CRM: OAuth connection, lead creation and a "call within 24 hours" task for each lead.
 * Uses ZOHO_CLIENT and ZOHO_SECRET, plus optional ZOHO_LEAD_OWNER_ID (the Zoho user ID that new
 * leads and tasks are assigned to; otherwise Zoho assigns them to the connected user).
 *
 * An admin connects once by opening /api/zoho/callback. The refresh token is then kept in MongoDB
 * (collection "integrations"), and short-lived access tokens are cached beside it, because Zoho
 * limits how often new ones can be requested.
 */

// Adding a scope means an admin must connect again at /api/zoho/callback; until then, tasks fail
// with a scope error in the log and leads are still created.
const SCOPE = "ZohoCRM.modules.leads.CREATE,ZohoCRM.modules.tasks.CREATE";
const FOLLOW_UP_DAYS = 1;
const MS_PER_DAY = 86_400_000;
const ZOHO_TIME_ZONE = "Asia/Kolkata";
const DEFAULT_ACCOUNTS_URL = "https://accounts.zoho.in";
// Zoho's data centres. The client secret is only ever sent to one of these.
const ACCOUNTS_URLS: ReadonlySet<string> = new Set([
  "https://accounts.zoho.com",
  "https://accounts.zoho.in",
  "https://accounts.zoho.eu",
  "https://accounts.zoho.com.au",
  "https://accounts.zoho.com.cn",
  "https://accounts.zoho.jp",
  "https://accounts.zoho.sa",
  "https://accounts.zohocloud.ca",
]);

const TIMEOUT_MS = 10_000;
const MS_PER_SECOND = 1000;
const DEFAULT_EXPIRES_IN_SECONDS = 3600;
// Renew a little early, so a token never expires mid-request.
const EXPIRY_MARGIN_MS = 60_000;
const HTTP_UNAUTHORIZED = 401;

// Zoho rejects the whole record when a value is longer than its field.
const MAX = { firstName: 40, lastName: 80, company: 100, phone: 30, jobTitle: 100, website: 255, subject: 200, description: 32_000 } as const;

type Connection = {
  _id: "zoho";
  accountsUrl: string;
  apiDomain: string;
  refreshToken: string;
  accessToken: string;
  accessTokenExpiresAt: Date;
  connectedBy: string;
  connectedAt: Date;
};

type TokenResponse = { access_token?: string; refresh_token?: string; api_domain?: string; expires_in?: number; error?: string };

export type ZohoLead = {
  /** Which form it came from, e.g. "Contact form". */
  readonly formLabel: string;
  readonly email: string;
  readonly name: string;
  readonly phone?: string;
  readonly company?: string;
  readonly jobTitle?: string;
  readonly website?: string;
  /** Every submitted field as [label, value] pairs, for the description. Empty values are skipped. */
  readonly details: readonly (readonly [string, string])[];
};

export class ZohoNotConnectedError extends Error {
  constructor() {
    super("Zoho CRM is not connected. Sign in to /admin, then open /api/zoho/callback.");
  }
}

export const isZohoConfigured = (): boolean => !!process.env.ZOHO_CLIENT && !!process.env.ZOHO_SECRET;

const connections = async () => (await getDb()).collection<Connection>("integrations");

function credentials() {
  const { ZOHO_CLIENT, ZOHO_SECRET } = process.env;
  if (!ZOHO_CLIENT || !ZOHO_SECRET) throw new Error("ZOHO_CLIENT and ZOHO_SECRET must be set");
  return { client_id: ZOHO_CLIENT, client_secret: ZOHO_SECRET };
}

/** The accounts URL if it is a real Zoho data centre; throws otherwise. */
function checkedAccountsUrl(url: string): string {
  const clean = url.replace(/\/+$/, "");
  if (!ACCOUNTS_URLS.has(clean)) throw new Error(`Not a Zoho accounts URL: ${clean}`);
  return clean;
}

const defaultAccountsUrl = () => checkedAccountsUrl(process.env.ZOHO_ACCOUNTS_URL || DEFAULT_ACCOUNTS_URL);

/** Zoho's consent page. access_type=offline with prompt=consent makes Zoho return a refresh token every time. */
export function authorizeUrl(redirectUri: string, state: string): string {
  const url = new URL("/oauth/v2/auth", defaultAccountsUrl());
  url.search = new URLSearchParams({
    scope: SCOPE,
    client_id: credentials().client_id,
    response_type: "code",
    access_type: "offline",
    prompt: "consent",
    redirect_uri: redirectUri,
    state,
  }).toString();
  return url.toString();
}

async function requestToken(accountsUrl: string, params: Record<string, string>) {
  const res = await fetch(`${accountsUrl}/oauth/v2/token`, {
    method: "POST",
    body: new URLSearchParams({ ...credentials(), ...params }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  // Zoho reports token errors in the body, often with status 200.
  const data = (await res.json().catch(() => ({}))) as TokenResponse;
  if (!res.ok || data.error || !data.access_token) {
    throw new Error(`Zoho token request failed (${res.status}): ${data.error ?? "no access token returned"}`);
  }
  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    apiDomain: data.api_domain,
    accessTokenExpiresAt: new Date(Date.now() + (data.expires_in ?? DEFAULT_EXPIRES_IN_SECONDS) * MS_PER_SECOND),
  };
}

/** Exchanges the code from Zoho's redirect and saves the connection, replacing any earlier one. */
export async function connectZoho(opts: { code: string; redirectUri: string; accountsServer: string | null; adminName: string }): Promise<void> {
  const accountsUrl = opts.accountsServer ? checkedAccountsUrl(opts.accountsServer) : defaultAccountsUrl();
  const { refreshToken, apiDomain, ...access } = await requestToken(accountsUrl, {
    grant_type: "authorization_code",
    code: opts.code,
    redirect_uri: opts.redirectUri,
  });
  if (!refreshToken || !apiDomain) throw new Error("Zoho did not return a refresh token and API domain");
  await (await connections()).replaceOne(
    { _id: "zoho" },
    { accountsUrl, apiDomain, refreshToken, ...access, connectedBy: opts.adminName, connectedAt: new Date() },
    { upsert: true },
  );
}

/** A working access token and the API domain to use it on. `rejected` is a cached token Zoho just refused. */
async function getAccess(rejected?: string): Promise<{ token: string; apiDomain: string }> {
  const col = await connections();
  const conn = await col.findOne({ _id: "zoho" });
  if (!conn) throw new ZohoNotConnectedError();
  if (conn.accessToken !== rejected && conn.accessTokenExpiresAt.getTime() - EXPIRY_MARGIN_MS > Date.now()) {
    return { token: conn.accessToken, apiDomain: conn.apiDomain };
  }
  const { accessToken, accessTokenExpiresAt } = await requestToken(conn.accountsUrl, {
    grant_type: "refresh_token",
    refresh_token: conn.refreshToken,
  });
  // Matching on the refresh token avoids overwriting a connection an admin has just replaced.
  await col.updateOne({ _id: "zoho", refreshToken: conn.refreshToken }, { $set: { accessToken, accessTokenExpiresAt } });
  return { token: accessToken, apiDomain: conn.apiDomain };
}

const owner = (): { id: string } | undefined => (process.env.ZOHO_LEAD_OWNER_ID ? { id: process.env.ZOHO_LEAD_OWNER_ID } : undefined);

function leadRecord(lead: ZohoLead): Record<string, unknown> {
  const words = lead.name.split(/\s+/).filter(Boolean);
  const lastName = words.pop() ?? lead.email; // Last_Name is mandatory in Zoho
  const lines = lead.details.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
  const fields: Record<string, unknown> = {
    Last_Name: lastName.slice(0, MAX.lastName),
    First_Name: words.join(" ").slice(0, MAX.firstName),
    Email: lead.email,
    Phone: lead.phone?.slice(0, MAX.phone),
    // Mandatory in Zoho's standard Leads layout, but optional on our forms.
    Company: (lead.company || "Not provided").slice(0, MAX.company),
    Designation: lead.jobTitle?.slice(0, MAX.jobTitle),
    Website: lead.website?.slice(0, MAX.website),
    Lead_Source: "Website",
    Description: [`Website: ${lead.formLabel}`, ...lines].join("\n").slice(0, MAX.description),
    Owner: owner(),
  };
  return Object.fromEntries(Object.entries(fields).filter(([, v]) => !!v));
}

/** Posts one record to a Zoho module, retrying once with a fresh token. Returns the new record's ID. */
async function createRecord(moduleName: "Leads" | "Tasks", record: Record<string, unknown>): Promise<string> {
  const body = JSON.stringify({ data: [record] });
  const post = ({ token, apiDomain }: { token: string; apiDomain: string }) =>
    fetch(`${apiDomain}/crm/v8/${moduleName}`, {
      method: "POST",
      headers: { Authorization: `Zoho-oauthtoken ${token}`, "Content-Type": "application/json" },
      body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

  const access = await getAccess();
  let res = await post(access);
  if (res.status === HTTP_UNAUTHORIZED) res = await post(await getAccess(access.token));

  const data = (await res.json().catch(() => ({}))) as {
    code?: string;
    data?: { status?: string; code?: string; details?: { id?: string; api_name?: string } }[];
  };
  const result = data.data?.[0];
  if (result?.status !== "success" || !result.details?.id) {
    const field = result?.details?.api_name ? `, field ${result.details.api_name}` : "";
    throw new Error(`Zoho rejected the ${moduleName === "Leads" ? "lead" : "task"} (${res.status}): ${result?.code ?? data.code ?? "unknown error"}${field}`);
  }
  return result.details.id;
}

/** Tomorrow's date in India, as Zoho's Due_Date wants it ("YYYY-MM-DD"). */
const followUpDate = (): string => new Date(Date.now() + FOLLOW_UP_DAYS * MS_PER_DAY).toLocaleDateString("en-CA", { timeZone: ZOHO_TIME_ZONE });

/** Adds a high-priority "call within 24 hours" task to the lead. Returns the task's ID. */
export async function createZohoFollowUpTask(zohoLeadId: string, lead: ZohoLead): Promise<string> {
  return createRecord("Tasks", {
    Subject: `Call ${lead.name || lead.email} (${lead.formLabel}) within 24 hours`.slice(0, MAX.subject),
    Due_Date: followUpDate(),
    Priority: "High",
    Status: "Not Started",
    What_Id: { id: zohoLeadId },
    $se_module: "Leads",
    Description: [lead.phone ? `Phone: ${lead.phone}` : "No phone given", `Email: ${lead.email}`].join("\n"),
    ...(owner() ? { Owner: owner() } : {}),
  });
}

/** Creates the lead and returns its Zoho ID. Throws if Zoho is not connected or rejects the lead. */
export async function createZohoLead(lead: ZohoLead): Promise<string> {
  return createRecord("Leads", leadRecord(lead));
}

/**
 * Background version for /api/contact: creates the lead and its follow-up task. Returns the lead's
 * Zoho ID, or undefined if it could not be created. Never throws. Does nothing if Zoho's keys are not set.
 */
export async function sendLeadToZoho(lead: ZohoLead): Promise<string | undefined> {
  if (!isZohoConfigured()) return undefined;
  let id: string;
  try {
    id = await createZohoLead(lead);
  } catch (err) {
    console.error(`[zoho] could not create lead (${lead.formLabel})`, err);
    return undefined;
  }
  try {
    await createZohoFollowUpTask(id, lead);
  } catch (err) {
    console.error(`[zoho] lead ${id} created, but its follow-up task was not`, err);
  }
  return id;
}
