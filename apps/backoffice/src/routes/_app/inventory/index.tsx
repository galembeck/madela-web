import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_app/inventory/")({
  component: InventoryPage,
});

function InventoryPage() {
  return <PagePlaceholder title="Estoque" />;
}
