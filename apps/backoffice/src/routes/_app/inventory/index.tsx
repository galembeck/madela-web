import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";
import { requirePermission } from "@/lib/route-guards";

export const Route = createFileRoute("/_app/inventory/")({
  beforeLoad: requirePermission("PRODUCTION_VIEW"),
  component: InventoryPage,
});

function InventoryPage() {
  return <PagePlaceholder title="Estoque" />;
}
