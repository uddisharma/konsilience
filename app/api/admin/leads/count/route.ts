import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/server/auth";
import { route } from "@/lib/server/http";
import { countNewLeads } from "@/lib/server/leadsAdmin";

// The "new leads" badge in the admin menu polls this.
export const GET = route(async (req: Request) => {
  await requireAdmin(req);
  return NextResponse.json({ new: await countNewLeads() });
});
