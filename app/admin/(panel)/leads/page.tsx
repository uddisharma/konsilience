import { PageTitle } from "@/components/admin/AdminShell";
import Leads from "@/components/admin/Leads";

export default function AdminLeadsPage() {
  return (
    <>
      <PageTitle title="Leads" text="Every website form submission, newest first. Click a lead to see its details and mark it contacted, enrolled or lost." />
      <Leads />
    </>
  );
}
