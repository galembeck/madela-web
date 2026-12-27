import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";
import { requirePermission } from "@/lib/route-guards";

export const Route = createFileRoute("/_app/production/new-cut/")({
  beforeLoad: requirePermission("PRODUCTION_EDIT"),
  component: NewCutPage,
});

function NewCutPage() {
  return <PagePlaceholder title="Registrar corte" />;
}
