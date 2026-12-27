import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_app/account/")({
  component: AccountPage,
});

function AccountPage() {
  return <PagePlaceholder title="Minha conta" />;
}
