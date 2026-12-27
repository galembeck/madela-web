import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";
import { requirePermission } from "@/lib/route-guards";

export const Route = createFileRoute("/_app/costs/")({
  beforeLoad: requirePermission("FINANCE_VIEW"),
  component: CostsPage,
});

function CostsPage() {
  return <PagePlaceholder title="Custos" />;
}
