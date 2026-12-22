import "server-only";
import type { Lead } from "./leads";

/*
 * Instant new-lead alert to the team in Slack, through an Incoming Webhook
 * (api.slack.com/apps > your app > Incoming Webhooks > Add New Webhook to Workspace, pick the channel).
 * The URL goes in SLACK_LEADS_WEBHOOK_URL. Without it, the team still gets the usual email.
 */

const SLACK_WEBHOOK_PREFIX = "https://hooks.slack.com/";
const TIMEOUT_MS = 10_000;
const MAX_DETAIL_CHARS = 2500;

// Slack's mrkdwn treats these as control characters; escape them in visitor-typed text.
const slackEscape = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Posts the lead to Slack. Never throws; does nothing when the webhook is not set. */
export async function alertTeam(lead: Pick<Lead, "formLabel" | "name" | "email" | "phone" | "track" | "details">, zohoLeadId?: string): Promise<void> {
  const url = process.env.SLACK_LEADS_WEBHOOK_URL;
  if (!url) return;
  if (!url.startsWith(SLACK_WEBHOOK_PREFIX)) {
    console.error("[alert] SLACK_LEADS_WEBHOOK_URL is not a Slack webhook URL");
    return;
  }
  const lines = lead.details
    .filter(([, v]) => v)
    .map(([k, v]) => `*${slackEscape(k)}:* ${slackEscape(v)}`)
    .join("\n")
    .slice(0, MAX_DETAIL_CHARS);
  const heading = `New lead: ${lead.formLabel}${lead.track ? ` (${lead.track})` : ""}`;
  const footer = [lead.phone ? `Call within 24h: ${lead.phone}` : "No phone given: reply by email", zohoLeadId ? `Zoho lead ${zohoLeadId}` : ""].filter(Boolean).join(" · ");
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: `${heading}: ${lead.name || lead.email}`,
        blocks: [
          { type: "header", text: { type: "plain_text", text: heading.slice(0, 150) } },
          { type: "section", text: { type: "mrkdwn", text: lines || slackEscape(lead.email) } },
          { type: "context", elements: [{ type: "mrkdwn", text: slackEscape(footer) }] },
        ],
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) console.error("[alert] Slack refused the alert", res.status, await res.text().catch(() => ""));
  } catch (err) {
    console.error("[alert] could not reach Slack", err);
  }
}
