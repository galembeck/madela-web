import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/page-placeholder";
import { requirePermission } from "@/lib/route-guards";

export const Route = createFileRoute("/_app/expenses/")({
  beforeLoad: requirePermission("FINANCE_VIEW"),
  component: ExpensesPage,
});

function ExpensesPage() {
  return <PagePlaceholder title="Despesas" />;
}
