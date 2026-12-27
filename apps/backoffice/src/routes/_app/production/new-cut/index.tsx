import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_app/production/new-cut/")({
  component: NewCutPage,
});

function NewCutPage() {
  return <PagePlaceholder title="Registrar corte" />;
}
