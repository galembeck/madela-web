import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { buttonStyles } from "@madela/ui/components/button/button";
import { Link } from "@tanstack/react-router";
import { HammerIcon, PlusIcon } from "lucide-react";
import { PermissionGate } from "@/components/permission-gate";
import { PrintLabelsButton } from "@/routes/_app/orders/-components/print-labels-button";
import { ShipOrderButton } from "@/routes/_app/orders/$orderId/-components/ship-order-button";

export interface OrderNextStepProps {
  order: Order;
}

export function OrderNextStep({ order }: OrderNextStepProps) {
  const { batch, situation } = order;

  if (situation === "READY") {
    return (
      <PermissionGate permission="ORDERS_EDIT">
        <PrintLabelsButton orders={[order]} variant="outline" />
        <ShipOrderButton order={order} />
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
