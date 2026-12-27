import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";
import { requirePermission } from "@/lib/route-guards";

export const Route = createFileRoute("/_app/production/$batchId/")({
  beforeLoad: requirePermission("PRODUCTION_VIEW"),
  component: BatchPage,
});

function BatchPage() {
  return <PagePlaceholder title="Lote" />;
}
