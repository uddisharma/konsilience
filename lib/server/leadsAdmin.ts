import "server-only";
import { ObjectId, type Filter } from "mongodb";
import { HttpError } from "./http";
import { LEAD_STATUSES, leadsCollection, type Lead, type LeadStatus } from "./leads";

/* Reading and updating leads for the admin panel (/admin/leads). */

export type LeadPublic = Omit<Lead, "_id" | "unsubscribeToken" | "createdAt" | "unsubscribedAt" | "statusChangedAt" | "sent"> & {
  id: string;
  createdAt: string;
  unsubscribedAt?: string;
  statusChangedAt?: string;
  sent: Partial<Record<keyof Lead["sent"], string>>;
};

export type LeadQuery = { status?: LeadStatus; type?: string; batch?: string; from?: string; to?: string; q?: string; limit: number; skip: number };

const MAX_LIMIT = 200;
const MAX_NOTES_CHARS = 5000;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
// Escapes regex metacharacters so a search for "a.b+c" matches that text literally.
const REGEX_SPECIAL_RE = /[.*+?^${}()|[\]\\]/g;

const iso = (d?: Date): string | undefined => (d ? d.toISOString() : undefined);

function toPublic(lead: Lead): LeadPublic {
  const { _id, unsubscribeToken: _token, createdAt, unsubscribedAt, statusChangedAt, sent, ...rest } = lead;
  void _token;
  return {
    ...rest,
    id: (_id as ObjectId).toString(),
    createdAt: createdAt.toISOString(),
    unsubscribedAt: iso(unsubscribedAt),
    statusChangedAt: iso(statusChangedAt),
    sent: Object.fromEntries(Object.entries(sent ?? {}).map(([k, v]) => [k, (v as Date).toISOString()])),
  };
}

/** A "YYYY-MM-DD" day in India time, as the start of that day (or of the next day, for `to`). */
function dayBoundary(ymd: string | undefined, end: boolean): Date | undefined {
  if (!ymd || !ISO_DATE_RE.test(ymd)) return undefined;
  const d = new Date(`${ymd}T00:00:00+05:30`);
  if (Number.isNaN(d.getTime())) return undefined;
  if (end) d.setUTCDate(d.getUTCDate() + 1);
  return d;
}

export async function listLeads(query: LeadQuery): Promise<{ leads: LeadPublic[]; total: number; counts: Record<LeadStatus, number> }> {
  const col = await leadsCollection();
  const base: Filter<Lead> = {};
  if (query.type) base.type = query.type;
  if (query.batch) base.batch = query.batch;
  const from = dayBoundary(query.from, false);
  const to = dayBoundary(query.to, true);
  if (from || to) base.createdAt = { ...(from && { $gte: from }), ...(to && { $lt: to }) };
  if (query.q) {
    const re = new RegExp(query.q.replace(REGEX_SPECIAL_RE, "\\$&"), "i");
    base.$or = [{ name: re }, { email: re }, { phone: re }, { company: re }, { track: re }];
  }
  const filter: Filter<Lead> = query.status ? { ...base, status: query.status } : base;
  const [docs, total, grouped] = await Promise.all([
    col.find(filter).sort({ createdAt: -1 }).skip(query.skip).limit(Math.min(query.limit, MAX_LIMIT)).toArray(),
    col.countDocuments(filter),
    col.aggregate<{ _id: LeadStatus; n: number }>([{ $match: base }, { $group: { _id: "$status", n: { $sum: 1 } } }]).toArray(),
  ]);
  const counts = Object.fromEntries(LEAD_STATUSES.map((s) => [s, grouped.find((g) => g._id === s)?.n ?? 0])) as Record<LeadStatus, number>;
  return { leads: docs.map(toPublic), total, counts };
}

/** How many leads nobody has contacted yet: the badge in the admin menu. */
export async function countNewLeads(): Promise<number> {
  return (await leadsCollection()).countDocuments({ status: "new", type: { $ne: "newsletter" } });
}

export async function updateLead(id: string, input: unknown, adminName: string): Promise<LeadPublic> {
  if (!ObjectId.isValid(id)) throw new HttpError(404, "Lead not found");
  const body = (input ?? {}) as { status?: unknown; notes?: unknown };
  const set: Partial<Lead> = {};
  if (body.status !== undefined) {
    if (!LEAD_STATUSES.includes(body.status as LeadStatus)) throw new HttpError(400, `status must be one of ${LEAD_STATUSES.join(", ")}`);
    Object.assign(set, { status: body.status as LeadStatus, statusChangedAt: new Date(), statusChangedBy: adminName });
  }
  if (body.notes !== undefined) {
    if (typeof body.notes !== "string") throw new HttpError(400, "notes must be text");
    set.notes = body.notes.slice(0, MAX_NOTES_CHARS);
  }
  if (!Object.keys(set).length) throw new HttpError(400, "Nothing to update");
  const lead = await (await leadsCollection()).findOneAndUpdate({ _id: new ObjectId(id) }, { $set: set }, { returnDocument: "after" });
  if (!lead) throw new HttpError(404, "Lead not found");
  return toPublic(lead);
}
