import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_app/notifications/")({
  component: NotificationsPage,
});

function NotificationsPage() {
  return <PagePlaceholder title="Avisos" />;
}
