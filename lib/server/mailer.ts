import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";

/* SMTP settings shared by the form route and the lead follow-up emails. Settings come from .env (see .env.example). */

const SMTP_DEFAULT_PORT = 587; // STARTTLS
const SMTP_IMPLICIT_TLS_PORT = 465;

type SmtpTransporter = Transporter<SMTPTransport.SentMessageInfo>;

let cached: SmtpTransporter | undefined;

/** The SMTP transport, or null when SMTP_HOST, SMTP_USER and SMTP_PASS are not all set. */
export function mailTransport(): SmtpTransporter | null {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  const port = Number(SMTP_PORT || SMTP_DEFAULT_PORT);
  cached ??= nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === SMTP_IMPLICIT_TLS_PORT,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return cached;
}

/** The From address for every email the site sends. */
export const mailFrom = (): string => process.env.MAIL_FROM || `Konsilience Website <${process.env.SMTP_USER}>`;

// Matches each HTML-special character: in `a<b & "c"` it matches "<", "&" and the two quotes.
// Tester: https://regex101.com/?regex=%5B%26%3C%3E%22%27%5D&testString=a%3Cb%20%26%20%22c%22
const HTML_SPECIAL_RE = /[&<>"']/g;
const HTML_ENTITIES: Readonly<Record<string, string>> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const escapeHtml = (s: string): string => s.replace(HTML_SPECIAL_RE, (c) => HTML_ENTITIES[c] ?? c);
