import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { SALES_CHANNEL_LABELS } from "@madela/shared/enums/sales-channel";
import { formatShortDate } from "@madela/shared/utils/format";
import { buttonStyles } from "@madela/ui/components/button/button";
import { Link } from "@tanstack/react-router";
import { PencilIcon } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { PermissionGate } from "@/components/permission-gate";
import { BackToOrders } from "@/routes/_app/orders/-components/back-to-orders";
import { CancelOrderButton } from "@/routes/_app/orders/$orderId/-components/cancel-order-button";
import { OrderNextStep } from "@/routes/_app/orders/$orderId/-components/order-next-step";

export interface OrderHeaderProps {
  order: Order;
}

export function OrderHeader({ order }: OrderHeaderProps) {
  const { channel, code, id, orderedOn, status } = order;

  return (
    <div className="flex flex-col gap-5">
      <BackToOrders />
      <PageHeader
        actions={
          status === "OPEN" ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <PermissionGate permission="ORDERS_EDIT">
                <CancelOrderButton order={order} />
                <Link
                  className={buttonStyles({ variant: "outline" })}
                  params={{ orderId: id }}
                  preload={false}
                  search={true}
                  to="/orders/$orderId/edit"
                >
                  <PencilIcon aria-hidden="true" className="size-4.5" />
                  Editar
                </Link>
              </PermissionGate>
              <OrderNextStep order={order} />
            </div>
          ) : null
        }
        description={`${SALES_CHANNEL_LABELS[channel]}, ${formatShortDate(orderedOn)}`}
        title={`Pedido ${code}`}
      />
    </div>
  );
}
