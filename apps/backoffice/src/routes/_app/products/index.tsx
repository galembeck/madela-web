import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";
import { requirePermission } from "@/lib/route-guards";

export const Route = createFileRoute("/_app/products/")({
  beforeLoad: requirePermission("PRODUCTS_VIEW"),
  component: ProductsPage,
});

function ProductsPage() {
  return <PagePlaceholder title="Produtos" />;
}
