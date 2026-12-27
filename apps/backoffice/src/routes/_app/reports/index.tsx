import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_app/reports/")({
  component: ReportsPage,
});

function ReportsPage() {
  return <PagePlaceholder title="Relatórios" />;
}
