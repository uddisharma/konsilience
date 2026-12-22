import { after } from "next/server";
import { ATTRIBUTION_ROWS, clientIp, fieldReader, isEmail, passesTurnstile, rateLimited } from "@/lib/server/formGuard";
import { sendCandidateConfirmation } from "@/lib/server/leadMessages";
import { phoneDigits, saveLead, setZohoLeadId, type NewLead } from "@/lib/server/leads";
import { escapeHtml as escape, mailFrom, mailTransport } from "@/lib/server/mailer";
import { alertTeam } from "@/lib/server/teamAlert";
import { sendLeadToZoho, type ZohoLead } from "@/lib/server/zoho";
import { programFromTitle } from "@/lib/training";
import { siteConfig } from "@/site.config";

const SALES_EMAIL = siteConfig.contact.salesEmail;

// Receives every website form (contact, free SEO audit, job application, newsletter, training).
//   1. Saves it in MongoDB ("leads", see lib/server/leads.ts) before anything else, so nothing is lost.
//   2. Emails it to the sales inbox.
//   3. After the response: creates a Zoho CRM lead with a "call within 24 hours" task (everything except
//      job applications, once an admin has connected Zoho at /api/zoho/callback), alerts the team in Slack,
//      and sends training candidates a confirmation by email and WhatsApp.
// Settings come from environment variables; see .env.example.

type FormType = "contact" | "audit" | "design_partner" | "training" | "application" | "newsletter";

const HTTP_BAD_REQUEST = 400;
const HTTP_FORBIDDEN = 403;
const HTTP_TOO_MANY_REQUESTS = 429;
const HTTP_SERVER_ERROR = 500;
const HTTP_BAD_GATEWAY = 502;
const HTTP = { badRequest: HTTP_BAD_REQUEST, forbidden: HTTP_FORBIDDEN, tooMany: HTTP_TOO_MANY_REQUESTS, serverError: HTTP_SERVER_ERROR, badGateway: HTTP_BAD_GATEWAY } as const;

const BYTES_PER_KB = 1024;
const BYTES_PER_MB = BYTES_PER_KB * BYTES_PER_KB;
const MAX_CV_MB = 5;
const MAX_CV_BYTES = MAX_CV_MB * BYTES_PER_MB;
const CV_TYPES = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

const bad = (error: string, status: number = HTTP.badRequest): Response => Response.json({ ok: false, error }, { status });

function emailHtml(title: string, rows: [string, string][]) {
  const body = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 14px;background:#f5f6f8;font-weight:600;width:170px;vertical-align:top">${escape(k)}</td>` +
        `<td style="padding:10px 14px;white-space:pre-wrap">${escape(v)}</td></tr>`,
    )
    .join("");
  return `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111">
    <h2 style="margin:0 0 16px">${escape(title)}</h2>
    <table style="border-collapse:collapse;width:100%;max-width:640px;border:1px solid #e5e7eb">${body}</table>
    <p style="color:#888;font-size:12px;margin-top:16px">Sent from the konsilience.tech website.</p>
  </div>`;
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (rateLimited(ip)) return bad("Too many submissions. Please try again in a few minutes.", HTTP.tooMany);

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
    return bad("We couldn't verify you're not a bot. Please wait a moment and submit again.", HTTP.forbidden);
  }

  const type = (get("type") || "contact") as FormType;
  const name = get("name");
  const email = get("email");
  const source = get("source");

  if (!isEmail(email)) return bad("Please enter a valid email address.");

  let subject: string;
  let rows: [string, string][];
  const attachments: { filename: string; content: Buffer; contentType: string }[] = [];
  // Contact details for Zoho CRM. Job applications are not sales leads, so they stay undefined.
  let lead: Omit<ZohoLead, "details"> | undefined;

  if (type === "contact") {
    if (!name || !get("project")) return bad("Please fill in your name and project details.");
    subject = `New enquiry: ${name}${get("budget") ? ` (${get("budget")})` : ""}`;
    rows = [
      ["Name", name],
      ["Email", email],
      ["Phone", get("phone")],
      ["Designation", get("designation")],
      ["Company", get("company")],
      ["Budget", get("budget")],
      ["Project", get("project")],
      ["Page", source],
    ];
    lead = { formLabel: "Contact form", email, name, phone: get("phone"), company: get("company"), jobTitle: get("designation") };
  } else if (type === "application") {
    const role = get("role");
    if (!name || !role) return bad("Please fill in your name.");
    const cv = form.get("cv");
    if (!(cv instanceof File) || cv.size === 0) return bad("Please attach your CV.");
    if (cv.size > MAX_CV_BYTES) return bad(`CV must be ${MAX_CV_MB} MB or smaller.`);
    if (!CV_TYPES.includes(cv.type)) return bad("CV must be a PDF or Word document.");
    attachments.push({ filename: cv.name, content: Buffer.from(await cv.arrayBuffer()), contentType: cv.type });
    subject = `Job application: ${role} (${name})`;
    rows = [
      ["Role", role],
      ["Name", name],
      ["Email", email],
      ["Phone", get("phone")],
      ["LinkedIn / Portfolio", get("linkedin")],
      ["Why us", get("note")],
      ["CV", cv.name],
      ["Page", source],
    ];
  } else if (type === "audit") {
    // The URL field is "site_url": "website" is the honeypot.
    const site = get("site_url");
    if (!name || !site) return bad("Please fill in your name and website.");
    subject = `Free SEO audit request: ${site} (${name})`;
    rows = [
      ["Name", name],
      ["Work email", email],
      ["Website", site],
      ["Main goal", get("goal")],
      ["Page", source],
    ];
    lead = { formLabel: "Free SEO audit", email, name, website: site };
  } else if (type === "design_partner") {
    const company = get("company");
    const useCase = get("use_case");
    if (!name || !company || !useCase) return bad("Please fill in your name, company and how you use AI.");
    subject = `Trasys design partner application: ${company} (${name})`;
    rows = [
      ["Name", name],
      ["Work email", email],
      ["Company", company],
      ["Role", get("role")],
      ["AI use case", useCase],
      ["Page", source],
    ];
    lead = { formLabel: "Trasys design partner", email, name, company, jobTitle: get("role") };
  } else if (type === "training") {
    const track = get("track");
    if (!name || !track) return bad("Please fill in your name and pick a batch.");
    subject = `Training enquiry: ${track} (${name})`;
    rows = [
      ["Name", name],
      ["Email", email],
      ["Phone", get("phone")],
      ["Track", track],
      ["Current level", get("level")],
      ["College / company", get("org")],
      ["Goal", get("goal")],
      ["Page", source],
    ];
    lead = { formLabel: "Training enquiry", email, name, phone: get("phone"), company: get("org") };
  } else if (type === "newsletter") {
    subject = `Newsletter sign-up: ${email}`;
    rows = [
      ["Email", email],
      ["Page", source],
    ];
    lead = { formLabel: "Newsletter sign-up", name, email };
  } else {
    return bad("Unknown form type.");
  }
  rows.push(...ATTRIBUTION_ROWS.map(([label, key]): [string, string] => [label, get(key)]));

  // 1. Save first, so the lead survives even if email, Zoho and Slack all fail.
  const track = type === "training" ? get("track") : "";
  const record: NewLead = {
    type,
    formLabel: lead?.formLabel ?? "Job application",
    name,
    email,
    phone: get("phone") || undefined,
    phoneDigits: phoneDigits(get("phone")),
    company: lead?.company || undefined,
    track: track || undefined,
    batch: track ? programFromTitle(track)?.batch.slug : undefined,
    details: rows,
    source,
  };
  const saved = await saveLead(record);
  // Job applications carry the CV only in the email, so they still need the email to succeed.
  const safelyStored = !!saved && type !== "application";

  // 3. Runs after the response is sent, so none of it slows the form down. It still runs if the
  // email below fails.
  after(async () => {
    const zohoLeadId = lead ? await sendLeadToZoho({ ...lead, details: rows }) : undefined;
    if (saved?._id && zohoLeadId) await setZohoLeadId(saved._id, zohoLeadId);
    await Promise.all([
      lead && type !== "newsletter" ? alertTeam(saved ?? record, zohoLeadId) : undefined,
      saved ? sendCandidateConfirmation(saved) : undefined,
    ]);
  });

  // 2. Email the sales inbox.
  const transporter = mailTransport();
  if (!transporter) {
    console.error("[contact] SMTP is not configured: set SMTP_HOST, SMTP_USER and SMTP_PASS");
    if (safelyStored) return Response.json({ ok: true });
    return bad(`Our form is temporarily unavailable. Please email ${SALES_EMAIL}.`, HTTP.serverError);
  }

  // Leads always reach the sales inbox, plus any other address set in MAIL_TO.
  const mailTo = process.env.MAIL_TO || SALES_EMAIL;
  const to = lead && !mailTo.toLowerCase().includes(SALES_EMAIL) ? `${SALES_EMAIL}, ${mailTo}` : mailTo;

  try {
    const info = await transporter.sendMail({
      from: mailFrom(),
      to,
      replyTo: name ? `${name} <${email}>` : email,
      subject,
      text: rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: emailHtml(subject, rows),
      attachments,
    });
    // With several recipients, sendMail succeeds even if the server refuses some of them.
    if (info.rejected.length) console.error("[contact] mail server refused recipients", info.rejected);
  } catch (err) {
    console.error("[contact] sendMail failed", err);
    if (safelyStored) return Response.json({ ok: true });
    return bad(`We couldn't send your message right now. Please email ${SALES_EMAIL}.`, HTTP.badGateway);
  }

  return Response.json({ ok: true });
}
