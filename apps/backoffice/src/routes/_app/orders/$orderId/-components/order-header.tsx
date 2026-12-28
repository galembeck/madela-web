import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { SALES_CHANNEL_LABELS } from "@madela/shared/enums/sales-channel";
import { formatShortDate } from "@madela/shared/utils/format";
import { PageHeader } from "@/components/page-header";
import { BackToOrders } from "@/routes/_app/orders/-components/back-to-orders";
import { OrderNextStep } from "@/routes/_app/orders/$orderId/-components/order-next-step";

export interface OrderHeaderProps {
  order: Order;
}

export function OrderHeader({ order }: OrderHeaderProps) {
  const { channel, code, orderedOn, status } = order;

  return (
    <div className="flex flex-col gap-5">
      <BackToOrders />
      <PageHeader
        actions={
          status === "OPEN" ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
