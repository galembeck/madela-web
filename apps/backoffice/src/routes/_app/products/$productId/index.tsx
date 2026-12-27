import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";
import { requirePermission } from "@/lib/route-guards";

export const Route = createFileRoute("/_app/products/$productId/")({
  beforeLoad: requirePermission("PRODUCTS_VIEW"),
  component: ProductPage,
});

function ProductPage() {
  return <PagePlaceholder title="Produto" />;
}
