import "server-only";

/*
 * WhatsApp messages through Meta's WhatsApp Cloud API (no middleman). The first message to a person
 * must be a template that Meta has approved, so each message below is a template you create in
 * WhatsApp Manager; its name goes in an env variable. Nothing is sent while the token, phone number
 * ID or a template name is missing. See .env.example for the variables and each template's placeholders.
 */

const DEFAULT_API_VERSION = "v23.0";
const DEFAULT_LANGUAGE = "en";
const TIMEOUT_MS = 10_000;

/** Templates the site sends, each named by an env variable. */
export type WhatsAppTemplate = "confirm" | "day2" | "day5" | "seatsClosing";

const TEMPLATE_ENV: Readonly<Record<WhatsAppTemplate, string>> = {
  confirm: "WHATSAPP_TEMPLATE_CONFIRM",
  day2: "WHATSAPP_TEMPLATE_DAY2",
  day5: "WHATSAPP_TEMPLATE_DAY5",
  seatsClosing: "WHATSAPP_TEMPLATE_SEATS_CLOSING",
};

export const isWhatsAppConfigured = (): boolean => !!process.env.WHATSAPP_TOKEN && !!process.env.WHATSAPP_PHONE_NUMBER_ID;

const templateName = (template: WhatsAppTemplate): string | undefined => process.env[TEMPLATE_ENV[template]] || undefined;

/** Whether this template can be sent: WhatsApp is set up and the template has a name. */
export const canSendWhatsApp = (template: WhatsAppTemplate): boolean => isWhatsAppConfigured() && !!templateName(template);

/**
 * Sends an approved template to `to` (country code + number, digits only). `params` fill the
 * template body's {{1}}, {{2}}, ... in order. Throws if WhatsApp refuses it.
 */
export async function sendWhatsAppTemplate(to: string, template: WhatsAppTemplate, params: readonly string[]): Promise<void> {
  const { WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_API_VERSION, WHATSAPP_TEMPLATE_LANG } = process.env;
  const name = templateName(template);
  if (!WHATSAPP_TOKEN || !WHATSAPP_PHONE_NUMBER_ID || !name) throw new Error(`WhatsApp template "${template}" is not configured`);
  const res = await fetch(`https://graph.facebook.com/${WHATSAPP_API_VERSION || DEFAULT_API_VERSION}/${encodeURIComponent(WHATSAPP_PHONE_NUMBER_ID)}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "template",
      template: {
        name,
        language: { code: WHATSAPP_TEMPLATE_LANG || DEFAULT_LANGUAGE },
        components: params.length ? [{ type: "body", parameters: params.map((text) => ({ type: "text", text: text || "-" })) }] : [],
      },
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: { message?: string; code?: number } };
    throw new Error(`WhatsApp refused template "${name}" (${res.status}): ${data.error?.message ?? "unknown error"}`);
  }
}
