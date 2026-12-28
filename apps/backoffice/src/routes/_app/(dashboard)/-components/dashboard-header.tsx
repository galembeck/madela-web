import { formatMonth } from "@madela/shared/utils/format";
import { buttonStyles } from "@madela/ui/components/button/button";
import { Link } from "@tanstack/react-router";
import { PlusIcon, ReceiptIcon } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { PermissionGate } from "@/components/permission-gate";
import { MonthStepper } from "@/routes/_app/(dashboard)/-components/month-stepper";

export interface DashboardHeaderProps {
  month: string;
}

export function DashboardHeader({ month }: DashboardHeaderProps) {
  return (
    <PageHeader
      actions={
        <div className="flex flex-col gap-3 sm:flex-row">
          <PermissionGate permission="FINANCE_EDIT">
            <Link
              className={buttonStyles({ variant: "outline" })}
              to="/expenses"
            >
              <ReceiptIcon aria-hidden="true" className="size-4.5" />
              Lançar despesa
            </Link>
          </PermissionGate>

          <PermissionGate permission="PRODUCTION_EDIT">
            <Link className={buttonStyles()} to="/production/new-cut">
              <PlusIcon aria-hidden="true" className="size-4.5" />
              Registrar corte
            </Link>
          </PermissionGate>
        </div>
      }
      title={formatMonth(month)}
    >
      <MonthStepper />
    </PageHeader>
  );
}
