import { redirect } from "next/navigation";
import { PageTitle } from "@/components/admin/AdminShell";
import Pricing from "@/components/admin/Pricing";
import { getSessionAdmin } from "@/lib/server/auth";

export default async function PricingPage() {
  const me = await getSessionAdmin();
  if (!me) redirect("/admin/login");
  return (
    <>
      <PageTitle title="Pricing and offers" text="Base prices for the ready-made apps, and offers for occasions like New Year or Eid." />
      <Pricing />
    </>
  );
}
