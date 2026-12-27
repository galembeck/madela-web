import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_app/production/")({
  component: ProductionPage,
});

function ProductionPage() {
  return <PagePlaceholder title="Produção" />;
}
