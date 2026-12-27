import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_workshop/workshop/")({
  component: WorkshopPage,
});

function WorkshopPage() {
  return <PagePlaceholder hasSidebar={false} title="Oficina" />;
}
