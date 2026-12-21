import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/server/auth";
import { route } from "@/lib/server/http";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/server/leads";
import { listLeads } from "@/lib/server/leadsAdmin";

export const GET = route(async (req: Request) => {
  await requireAdmin(req);
  const sp = new URL(req.url).searchParams;
  const status = sp.get("status");
  return NextResponse.json(
    await listLeads({
      status: LEAD_STATUSES.includes(status as LeadStatus) ? (status as LeadStatus) : undefined,
      type: sp.get("type")?.slice(0, 40) || undefined,
      batch: sp.get("batch")?.slice(0, 60) || undefined,
      from: sp.get("from") || undefined,
      to: sp.get("to") || undefined,
      q: sp.get("q")?.slice(0, 100) || undefined,
      limit: Number(sp.get("limit")) || 100,
      skip: Number(sp.get("skip")) || 0,
    }),
  );
});
