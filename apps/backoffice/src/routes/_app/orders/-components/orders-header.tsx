import { Button } from "@madela/ui/components/button/button";
import { RefreshCwIcon } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { PermissionGate } from "@/components/permission-gate";
import { PrintLabelsButton } from "@/routes/_app/orders/-components/print-labels-button";
import type { Order } from "@/routes/_app/orders/-types/order";
import { showUnavailableToast } from "@/routes/_app/orders/-utils/show-unavailable-toast";

export interface OrdersHeaderProps {
  orders: Order[];
}

export function OrdersHeader({ orders }: OrdersHeaderProps) {
  return (
    <PageHeader
      actions={
        <PermissionGate permission="ORDERS_EDIT">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button onClick={showUnavailableToast} variant="outline">
              <RefreshCwIcon aria-hidden="true" className="size-4.5" />
              Sincronizar agora
            </Button>
            <PrintLabelsButton orders={orders} />
          </div>
        </PermissionGate>
      }
      title="Pedidos"
    />
  );
}
