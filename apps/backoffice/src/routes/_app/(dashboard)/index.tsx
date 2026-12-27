import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_app/(dashboard)/")({
  component: DashboardPage,
});

function DashboardPage() {
  return <PagePlaceholder title="Início" />;
}
