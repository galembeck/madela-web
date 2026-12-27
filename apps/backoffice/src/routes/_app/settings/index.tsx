import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";
import { requirePermission } from "@/lib/route-guards";

export const Route = createFileRoute("/_app/settings/")({
  beforeLoad: requirePermission("SETTINGS_*"),
  component: SettingsPage,
});

function SettingsPage() {
  return <PagePlaceholder title="Configurações" />;
}
