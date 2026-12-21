import "server-only";
import { claimMessage, leadsCollection, type Lead, type LeadMessage } from "./leads";
import { escapeHtml, mailFrom, mailTransport } from "./mailer";
import { canSendWhatsApp, sendWhatsAppTemplate, type WhatsAppTemplate } from "./whatsapp";
import { batches, programFromTitle, type Batch } from "@/lib/training";
import { siteConfig, whatsappUrl } from "@/site.config";

/*
 * Messages to training candidates: the instant confirmation after the form, and the scheduled
 * follow-ups that /api/cron/lead-followups sends once a day:
 *   day 2         "did we reach you?" (if the team has not marked them contacted/enrolled/lost)
 *   day 5         a look at the week-by-week roadmap and projects
 *   seats closing a few days before the batch's `nextStart` date (set in lib/training.ts)
 * Each goes by email and, when set up, WhatsApp. Every email carries an unsubscribe link, and a
 * WhatsApp "STOP" reply unsubscribes too (see /api/whatsapp/webhook).
 */

type FollowUp = Extract<LeadMessage, "day2" | "day5" | "seatsClosing">;

const MS_PER_DAY = 86_400_000;
const DAY2_AFTER_DAYS = 2;
const DAY5_AFTER_DAYS = 5;
// Leads older than this get no day-2/day-5 message, so turning this on does not message old enquiries.
const MAX_AGE_DAYS = 14;
const SEATS_CLOSING_DAYS_BEFORE = 3;
// Enquiries older than this get no "seats closing" message either.
const SEATS_CLOSING_MAX_AGE_DAYS = 60;
const MAX_LEADS_PER_RUN = 300;
const TIME_ZONE = "Asia/Kolkata";

const ACTIVE_STATUSES: readonly Lead["status"][] = ["new", "contacted"];
// "Did we reach you?" only makes sense before the team has spoken to them.
const DAY2_STATUSES: readonly Lead["status"][] = ["new"];

const firstName = (lead: Lead): string => lead.name.split(/\s+/)[0] || "there";
const absolute = (path: string): string => new URL(path, siteConfig.siteUrl).toString();
const unsubscribeUrl = (lead: Lead): string => absolute(`/api/leads/unsubscribe?token=${encodeURIComponent(lead.unsubscribeToken)}`);

/** "Mon, 12 Jan 2027" for a "YYYY-MM-DD" date, read as India time. */
const formatDate = (ymd: string): string =>
  new Date(`${ymd}T00:00:00+05:30`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: TIME_ZONE });

const batchOf = (lead: Lead): Batch | undefined => (lead.track ? programFromTitle(lead.track)?.batch : undefined);

type Content = { subject: string; paragraphs: string[]; link?: { label: string; href: string } };

function confirmContent(lead: Lead, batch: Batch | undefined): Content {
  const name = firstName(lead);
  const track = lead.track ?? "our training programme";
  if (batch?.status === "soon") {
    return {
      subject: `You're on the list for ${batch.name}`,
      paragraphs: [
        `Hi ${name},`,
        `Thanks for your interest in ${batch.name}. This batch hasn't opened yet. You'll be the first to hear when it does, with dates and fees.`,
        "Want to start sooner? Reply to this email and we'll tell you about the batches running now.",
      ],
    };
  }
  const start = batch?.nextStart ? `The next batch starts on ${formatDate(batch.nextStart)}.` : "We'll confirm the next batch's start date on the call.";
  return {
    subject: `You're on the list: ${track}`,
    paragraphs: [
      `Hi ${name},`,
      `Thanks for reserving a seat in ${track}. ${start}`,
      `What happens next: someone from our training team will call you within 24 hours${lead.phone ? ` on ${lead.phone}` : ""} to talk through the batch, the schedule and the fee. There's no payment until you decide.`,
      "Can't take a call? Just reply to this email with a good time.",
    ],
    link: batch?.roadmap ? { label: "See the week-by-week roadmap", href: absolute(batch.roadmap) } : undefined,
  };
}

function followUpContent(step: FollowUp, lead: Lead, batch: Batch): Content {
  const name = firstName(lead);
  if (step === "day2") {
    return {
      subject: `Did we reach you about ${batch.name}?`,
      paragraphs: [
        `Hi ${name},`,
        `You asked about ${lead.track ?? batch.name} two days ago. If we haven't managed to reach you yet, reply with a time that suits you and we'll call then.`,
        whatsappUrl ? "You can also message us on WhatsApp." : "",
      ],
      link: whatsappUrl ? { label: "Message us on WhatsApp", href: whatsappUrl } : undefined,
    };
  }
  if (step === "day5") {
    return {
      subject: `What you'll build in ${batch.name}`,
      paragraphs: [
        `Hi ${name},`,
        `Here is the full week-by-week plan for ${batch.name}: what you learn each week, the projects you ship, and how you finish with a deployed portfolio.`,
        "Questions about the fee or the schedule? Reply to this email.",
      ],
      link: batch.roadmap ? { label: "Open the roadmap", href: absolute(batch.roadmap) } : undefined,
    };
  }
  return {
    subject: `Seats closing: ${batch.name} starts ${batch.nextStart ? formatDate(batch.nextStart) : "soon"}`,
    paragraphs: [
      `Hi ${name},`,
      `The next ${batch.name} batch starts on ${batch.nextStart ? formatDate(batch.nextStart) : "soon"} and seats are nearly full.`,
      "If you'd like to join, reply to this email or call us and we'll hold a seat for you.",
    ],
  };
}

function emailHtml(content: Content, lead: Lead): string {
  const paras = content.paragraphs
    .filter(Boolean)
    .map((p) => `<p style="margin:0 0 14px">${escapeHtml(p)}</p>`)
    .join("");
  const button = content.link
    ? `<p style="margin:20px 0"><a href="${escapeHtml(content.link.href)}" style="background:#2563eb;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600">${escapeHtml(content.link.label)}</a></p>`
    : "";
  return `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#111;max-width:560px">
    ${paras}${button}
    <p style="margin:0 0 14px">The Konsilience training team</p>
    <p style="color:#888;font-size:12px;margin-top:24px">You're getting this because you filled in the training form on konsilience.tech.
    <a href="${escapeHtml(unsubscribeUrl(lead))}" style="color:#888">Unsubscribe</a></p>
  </div>`;
}

const emailText = (content: Content, lead: Lead): string =>
  [...content.paragraphs.filter(Boolean), content.link ? `${content.link.label}: ${content.link.href}` : "", "The Konsilience training team", `Unsubscribe: ${unsubscribeUrl(lead)}`]
    .filter(Boolean)
    .join("\n\n");

async function sendEmail(lead: Lead, content: Content): Promise<void> {
  const transport = mailTransport();
  if (!transport) throw new Error("SMTP is not configured");
  await transport.sendMail({
    from: mailFrom(),
    to: lead.name ? { name: lead.name, address: lead.email } : lead.email,
    replyTo: siteConfig.contact.salesEmail,
    subject: content.subject,
    text: emailText(content, lead),
    html: emailHtml(content, lead),
    list: { unsubscribe: { url: unsubscribeUrl(lead), comment: "Unsubscribe" } },
    headers: { "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
  });
}

function whatsAppParams(template: WhatsAppTemplate, lead: Lead, batch: Batch | undefined): string[] {
  const start = batch?.nextStart ? formatDate(batch.nextStart) : "to be confirmed";
  switch (template) {
    case "confirm":
      return [firstName(lead), lead.track ?? batch?.name ?? "our training", start];
    case "day2":
      return [firstName(lead)];
    case "day5":
      return [firstName(lead), batch?.roadmap ? absolute(batch.roadmap) : absolute("/academy")];
    case "seatsClosing":
      return [firstName(lead), batch?.name ?? "our training", start];
  }
}

/** Sends one message on one channel, claiming it first so it goes out once. Never throws. */
async function deliver(lead: Lead, claim: LeadMessage, send: () => Promise<void>): Promise<boolean> {
  if (!lead._id) return false;
  try {
    if (!(await claimMessage(lead._id, claim))) return false;
    await send();
    return true;
  } catch (err) {
    console.error(`[leads] could not send "${claim}" to lead ${lead._id.toString()}`, err);
    return false;
  }
}

/** Instant confirmation to a training candidate, by email and WhatsApp. Never throws. */
export async function sendCandidateConfirmation(lead: Lead): Promise<void> {
  if (lead.type !== "training") return;
  const batch = batchOf(lead);
  await Promise.all([
    deliver(lead, "confirmEmail", () => sendEmail(lead, confirmContent(lead, batch))),
    lead.phoneDigits && canSendWhatsApp("confirm")
      ? deliver(lead, "confirmWhatsapp", () => sendWhatsAppTemplate(lead.phoneDigits as string, "confirm", whatsAppParams("confirm", lead, batch)))
      : Promise.resolve(false),
  ]);
}

/** Sends one follow-up step by email, and by WhatsApp if possible. One claim covers both. */
async function sendFollowUp(step: FollowUp, lead: Lead, batch: Batch): Promise<boolean> {
  return deliver(lead, step, async () => {
    const results = await Promise.allSettled([
      sendEmail(lead, followUpContent(step, lead, batch)),
      lead.phoneDigits && canSendWhatsApp(step) ? sendWhatsAppTemplate(lead.phoneDigits, step, whatsAppParams(step, lead, batch)) : Promise.resolve(),
    ]);
    const failed = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
    if (failed.length === results.length) throw failed[0].reason;
    failed.forEach((f) => console.error(`[leads] "${step}" partly failed for lead ${lead._id?.toString()}`, f.reason));
  });
}

/** The follow-up a lead is due today, if any: at most one per lead per run. */
function dueStep(lead: Lead, batch: Batch, now: number): FollowUp | undefined {
  const age = now - lead.createdAt.getTime();
  if (batch.nextStart && !lead.sent.seatsClosing && age <= SEATS_CLOSING_MAX_AGE_DAYS * MS_PER_DAY) {
    const startsIn = new Date(`${batch.nextStart}T00:00:00+05:30`).getTime() - now;
    if (startsIn > 0 && startsIn <= SEATS_CLOSING_DAYS_BEFORE * MS_PER_DAY) return "seatsClosing";
  }
  if (age > MAX_AGE_DAYS * MS_PER_DAY) return undefined;
  if (age >= DAY5_AFTER_DAYS * MS_PER_DAY && !lead.sent.day5) return "day5";
  if (age >= DAY2_AFTER_DAYS * MS_PER_DAY && !lead.sent.day2 && !lead.sent.day5 && DAY2_STATUSES.includes(lead.status)) return "day2";
  return undefined;
}

/** Sends every follow-up due now. Run once a day by /api/cron/lead-followups. */
export async function runFollowUps(now: number = Date.now()): Promise<Record<FollowUp, number> & { checked: number }> {
  const counts = { day2: 0, day5: 0, seatsClosing: 0, checked: 0 };
  const open = batches.filter((b) => b.status === "open");
  const seatsClosingBatches = open.filter((b) => b.nextStart).map((b) => b.slug);
  const since = new Date(now - MAX_AGE_DAYS * MS_PER_DAY);
  const seatsSince = new Date(now - SEATS_CLOSING_MAX_AGE_DAYS * MS_PER_DAY);
  const leads = await (await leadsCollection())
    .find({
      type: "training",
      unsubscribed: false,
      status: { $in: [...ACTIVE_STATUSES] },
      batch: { $in: open.map((b) => b.slug) },
      $or: [{ createdAt: { $gte: since } }, { batch: { $in: seatsClosingBatches }, createdAt: { $gte: seatsSince }, "sent.seatsClosing": { $exists: false } }],
    })
    .sort({ createdAt: 1 })
    .limit(MAX_LEADS_PER_RUN)
    .toArray();

  for (const lead of leads) {
    counts.checked++;
    const batch = batchOf(lead);
    if (!batch) continue;
    const step = dueStep(lead, batch, now);
    if (step && (await sendFollowUp(step, lead, batch))) counts[step]++;
  }
  return counts;
}
