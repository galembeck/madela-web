import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";
import { requirePermission } from "@/lib/route-guards";

export const Route = createFileRoute("/_workshop/workshop/")({
  beforeLoad: requirePermission("PRODUCTION_EDIT"),
  component: WorkshopPage,
});

function WorkshopPage() {
  return <PagePlaceholder hasSidebar={false} title="Oficina" />;
}
