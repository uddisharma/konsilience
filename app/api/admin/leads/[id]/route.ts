import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/server/auth";
import { readJson, route } from "@/lib/server/http";
import { updateLead } from "@/lib/server/leadsAdmin";

// Change a lead's status (new / contacted / enrolled / lost) or notes.
export const PATCH = route(async (req: Request, ctx: RouteContext<"/api/admin/leads/[id]">) => {
  const admin = await requireAdmin(req);
  const { id } = await ctx.params;
  return NextResponse.json({ lead: await updateLead(id, await readJson(req), admin.name) });
});
