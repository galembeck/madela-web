import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_app/production/$batchId/")({
  component: BatchPage,
});

function BatchPage() {
  return <PagePlaceholder title="Lote" />;
}
