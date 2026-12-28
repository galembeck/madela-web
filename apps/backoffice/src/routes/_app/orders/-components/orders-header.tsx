import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { Button, buttonStyles } from "@madela/ui/components/button/button";
import { Link } from "@tanstack/react-router";
import { PlusIcon, RefreshCwIcon } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { PermissionGate } from "@/components/permission-gate";
import { PrintLabelsButton } from "@/routes/_app/orders/-components/print-labels-button";
import { showUnavailableToast } from "@/routes/_app/orders/-utils/show-unavailable-toast";

export interface OrdersHeaderProps {
  orders: Order[];
}

export function OrdersHeader({ orders }: OrdersHeaderProps) {
  return (
    <PageHeader
      actions={
        <PermissionGate permission="ORDERS_EDIT">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button onClick={showUnavailableToast} variant="outline">
              <RefreshCwIcon aria-hidden="true" className="size-4.5" />
              Sincronizar agora
            </Button>
            <PrintLabelsButton orders={orders} variant="outline" />
            <Link className={buttonStyles()} search={true} to="/orders/new">
              <PlusIcon aria-hidden="true" className="size-4.5" />
              Novo pedido
            </Link>
          </div>
        </PermissionGate>
      }
      title="Pedidos"
    />
  );
}
