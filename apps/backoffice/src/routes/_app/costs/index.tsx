import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_app/costs/")({
  component: CostsPage,
});

function CostsPage() {
  return <PagePlaceholder title="Custos" />;
}
