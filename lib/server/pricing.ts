import "server-only";
import { z } from "zod";
import { DEFAULT_PRICING, type Pricing } from "@/lib/pricing";
import { getDb, isDbConfigured } from "./db";

/* Package prices and seasonal offers: one document in the "settings" collection. */

const DOC_ID = "pricing";
const ID = z.enum(["launch", "growth", "custom"]);
const DAY = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use a date like 2027-01-31");

export const pricingSchema = z.object({
  published: z.boolean(),
  aedPerUsd: z.number().positive().max(100),
  packages: z
    .array(
      z.object({
        id: ID,
        name: z.string().trim().min(1).max(40),
        priceUsd: z.number().int().min(0).max(10_000_000),
        startsFrom: z.boolean(),
        monthlyUsd: z.number().int().min(0).max(1_000_000).nullable(),
        timeline: z.string().trim().min(1).max(60),
        includes: z.array(z.string().trim().min(1).max(160)).max(12),
      }),
    )
    .length(3),
  offers: z
    .array(
      z
        .object({
          id: z.string().trim().min(1).max(40),
          label: z.string().trim().min(1).max(60),
          percent: z.number().int().min(1).max(90),
          startsAt: DAY,
          endsAt: DAY,
          packages: z.array(ID).min(1),
          active: z.boolean(),
        })
        .refine((o) => o.startsAt <= o.endsAt, { message: "The last day must be on or after the first day", path: ["endsAt"] }),
    )
    .max(20),
});

type PricingDoc = Omit<Pricing, "updatedAt"> & { _id: string; updatedAt: Date };

/** The saved prices, or the defaults (not published) when there is no database or nothing saved yet. */
export async function getPricing(): Promise<Pricing> {
  if (!isDbConfigured()) return DEFAULT_PRICING;
  try {
    const doc = await (await getDb()).collection<PricingDoc>("settings").findOne({ _id: DOC_ID });
    if (!doc) return DEFAULT_PRICING;
    const { _id, updatedAt, ...rest } = doc;
    void _id;
    return { ...rest, updatedAt: updatedAt.toISOString() };
  } catch (err) {
    console.error("[pricing] read failed", err);
    return DEFAULT_PRICING;
  }
}

export async function savePricing(input: unknown): Promise<Pricing> {
  const data = pricingSchema.parse(input);
  const updatedAt = new Date();
  await (await getDb()).collection<PricingDoc>("settings").updateOne({ _id: DOC_ID }, { $set: { ...data, updatedAt } }, { upsert: true });
  return { ...data, updatedAt: updatedAt.toISOString() };
}
