import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_app/products/$productId/")({
  component: ProductPage,
});

function ProductPage() {
  return <PagePlaceholder title="Produto" />;
}
