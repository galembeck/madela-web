import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";
import { requirePermission } from "@/lib/route-guards";

export const Route = createFileRoute("/_app/production/")({
  beforeLoad: requirePermission("PRODUCTION_VIEW"),
  component: ProductionPage,
});

function ProductionPage() {
  return <PagePlaceholder title="Produção" />;
}
