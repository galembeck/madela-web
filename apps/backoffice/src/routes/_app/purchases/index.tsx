import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";
import { requirePermission } from "@/lib/route-guards";

export const Route = createFileRoute("/_app/purchases/")({
  beforeLoad: requirePermission("PURCHASES_VIEW"),
  component: PurchasesPage,
});

function PurchasesPage() {
  return <PagePlaceholder title="Compras" />;
}
