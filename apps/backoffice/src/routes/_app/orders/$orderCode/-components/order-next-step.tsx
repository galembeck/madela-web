import { buttonStyles } from "@madela/ui/components/button/button";
import { Link } from "@tanstack/react-router";
import { HammerIcon, PlusIcon } from "lucide-react";
import { PermissionGate } from "@/components/permission-gate";
import { PrintLabelsButton } from "@/routes/_app/orders/-components/print-labels-button";
import type { Order } from "@/routes/_app/orders/-types/order";

export interface OrderNextStepProps {
  order: Order;
}

export function OrderNextStep({ order }: OrderNextStepProps) {
  const { batch, status } = order;

  if (status === "ready") {
    return (
      <PermissionGate permission="ORDERS_EDIT">
        <PrintLabelsButton orders={[order]} />
      </PermissionGate>
    );
  }

  if (batch) {
    return (
      <PermissionGate permission="PRODUCTION_VIEW">
        <Link
          className={buttonStyles({ variant: "outline" })}
          params={{ batchId: batch.code }}
          to="/production/$batchId"
        >
          <HammerIcon aria-hidden="true" className="size-4.5" />
          Ver lote {batch.code}
        </Link>
      </PermissionGate>
    );
  }

  return (
    <PermissionGate permission="PRODUCTION_EDIT">
      <Link className={buttonStyles()} to="/production/new-cut">
        <PlusIcon aria-hidden="true" className="size-4.5" />
        Criar lote
      </Link>
    </PermissionGate>
  );
}
