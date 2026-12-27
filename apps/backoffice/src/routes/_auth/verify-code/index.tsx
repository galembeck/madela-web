import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_auth/verify-code/")({
  component: VerifyCodePage,
});

function VerifyCodePage() {
  return <PagePlaceholder hasSidebar={false} title="Digite o código" />;
}
