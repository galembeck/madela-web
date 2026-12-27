import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";
import { requirePermission } from "@/lib/route-guards";

export const Route = createFileRoute("/_app/reports/")({
  beforeLoad: requirePermission("REPORTS_VIEW"),
  component: ReportsPage,
});

function ReportsPage() {
  return <PagePlaceholder title="Relatórios" />;
}
