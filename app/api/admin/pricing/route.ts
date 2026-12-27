import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/server/auth";
import { readJson, route } from "@/lib/server/http";
import { getPricing, savePricing } from "@/lib/server/pricing";

// The pages that show package prices; they are refreshed as soon as prices or offers are saved.
const PRICED_PAGES = ["/app-like-uber", "/app-like-talabat"];

export const GET = route(async (req: Request) => {
  await requireAdmin(req);
  return NextResponse.json({ pricing: await getPricing() });
});

export const PUT = route(async (req: Request) => {
  await requireAdmin(req);
  const pricing = await savePricing(await readJson(req));
  for (const p of PRICED_PAGES) revalidatePath(p);
  return NextResponse.json({ pricing });
});
