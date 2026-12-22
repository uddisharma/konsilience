import "server-only";
import { randomBytes } from "node:crypto";
import type { Collection, ObjectId } from "mongodb";
import { getDb, isDbConfigured } from "./db";

/*
 * Every website form submission, saved in MongoDB (collection "leads") before anything else happens,
 * so a lead is never lost when email, Zoho or WhatsApp is down. Follow-up messages record here what
 * was sent, and an unsubscribe (email link or WhatsApp "STOP") stops all further follow-ups.
 *
 * The team works the list at /admin/leads. Marking a lead "contacted" stops the day-2 "did we reach
 * you?" message; "enrolled" or "lost" stops every follow-up.
 */

export const LEAD_STATUSES = ["new", "contacted", "enrolled", "lost"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

/** Messages a lead can receive, each at most once. */
export type LeadMessage = "confirmEmail" | "confirmWhatsapp" | "day2" | "day5" | "seatsClosing";

export type Lead = {
  _id?: ObjectId;
  /** Form type, e.g. "training" or "contact". */
  type: string;
  formLabel: string;
  name: string;
  email: string;
  phone?: string;
  /** Phone in international form, digits only (e.g. 9198xxxxxxxx), used for WhatsApp. */
  phoneDigits?: string;
  company?: string;
  /** Training form only: the batch option picked, as shown in the form, and its batch's slug. */
  track?: string;
  batch?: string;
  /** Every submitted field as [label, value] pairs. */
  details: [string, string][];
  source: string;
  status: LeadStatus;
  createdAt: Date;
  unsubscribed: boolean;
  unsubscribedAt?: Date;
  unsubscribeToken: string;
  zohoLeadId?: string;
  /** When each message was sent (or claimed for sending). */
  sent: Partial<Record<LeadMessage, Date>>;
  /** Team notes and who last changed the status, from /admin/leads. */
  notes?: string;
  statusChangedAt?: Date;
  statusChangedBy?: string;
};

export type NewLead = Omit<Lead, "_id" | "status" | "createdAt" | "unsubscribed" | "unsubscribeToken" | "sent">;

const TOKEN_BYTES = 24;
const INDIA_CODE = "91";
const INDIA_MOBILE_DIGITS = 10;
const MIN_INTERNATIONAL_DIGITS = 11;
const MAX_INTERNATIONAL_DIGITS = 15;

export const leadsCollection = async (): Promise<Collection<Lead>> => (await getDb()).collection<Lead>("leads");

/**
 * A phone number in WhatsApp's format (country code + number, digits only), or undefined if it
 * does not look like one. Numbers without a country code are taken as Indian.
 * "098283 81336" and "+91 98283-81336" both become "919828381336".
 */
export function phoneDigits(phone: string | undefined): string | undefined {
  if (!phone) return undefined;
  const hasPlus = phone.trim().startsWith("+");
  let digits = phone.replace(/\D/g, "");
  if (!hasPlus) {
    digits = digits.replace(/^00/, "").replace(/^0(?=\d{10}$)/, "");
    if (digits.length === INDIA_MOBILE_DIGITS) digits = INDIA_CODE + digits;
  }
  return digits.length >= MIN_INTERNATIONAL_DIGITS && digits.length <= MAX_INTERNATIONAL_DIGITS ? digits : undefined;
}

/** Saves a submission. Returns the saved lead, or null if MongoDB is not set up or the save failed. Never throws. */
export async function saveLead(input: NewLead): Promise<Lead | null> {
  if (!isDbConfigured()) {
    console.error("[leads] MONGODB_URI is not set: lead not saved");
    return null;
  }
  const lead: Lead = {
    ...input,
    status: "new",
    createdAt: new Date(),
    unsubscribed: false,
    unsubscribeToken: randomBytes(TOKEN_BYTES).toString("base64url"),
    sent: {},
  };
  try {
    const { insertedId } = await (await leadsCollection()).insertOne(lead);
    return { ...lead, _id: insertedId };
  } catch (err) {
    console.error("[leads] could not save lead", err);
    return null;
  }
}

/**
 * Claims a message for a lead so it is sent once, even if two runs overlap. Returns false if it
 * was already sent or the lead unsubscribed. The claim stays if sending then fails (at most once).
 */
export async function claimMessage(id: ObjectId, message: LeadMessage): Promise<boolean> {
  const key = `sent.${message}`;
  const res = await (await leadsCollection()).updateOne({ _id: id, unsubscribed: false, [key]: { $exists: false } }, { $set: { [key]: new Date() } });
  return res.modifiedCount === 1;
}

/** Records the lead's Zoho CRM ID. Never throws. */
export async function setZohoLeadId(id: ObjectId, zohoLeadId: string): Promise<void> {
  try {
    await (await leadsCollection()).updateOne({ _id: id }, { $set: { zohoLeadId } });
  } catch (err) {
    console.error("[leads] could not save the Zoho lead ID", err);
  }
}

/** Unsubscribes by the token in the email link. Returns false for an unknown token. */
export async function unsubscribeByToken(token: string): Promise<boolean> {
  if (!token) return false;
  const res = await (await leadsCollection()).updateOne({ unsubscribeToken: token }, { $set: { unsubscribed: true, unsubscribedAt: new Date() } });
  return res.matchedCount === 1;
}

/** Unsubscribes every lead with this WhatsApp number (after they reply STOP). Returns how many. */
export async function unsubscribeByPhone(digits: string): Promise<number> {
  const res = await (await leadsCollection()).updateMany({ phoneDigits: digits, unsubscribed: false }, { $set: { unsubscribed: true, unsubscribedAt: new Date() } });
  return res.modifiedCount;
}
