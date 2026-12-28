import { formatShortDate } from "@madela/shared/utils/format";
import { PageHeader } from "@/components/page-header";
import { SALES_CHANNELS } from "@/routes/_app/orders/-constants/sales-channels";
import type { Order } from "@/routes/_app/orders/-types/order";
import { BackToOrders } from "@/routes/_app/orders/$orderCode/-components/back-to-orders";
import { OrderNextStep } from "@/routes/_app/orders/$orderCode/-components/order-next-step";

export interface OrderHeaderProps {
  order: Order;
}

export function OrderHeader({ order }: OrderHeaderProps) {
  return (
    <div className="flex flex-col gap-5">
      <BackToOrders />
      <PageHeader
        actions={<OrderNextStep order={order} />}
        description={`${SALES_CHANNELS[order.channel]}, ${formatShortDate(order.date)}`}
        title={`Pedido ${order.code}`}
      />
    </div>
  );
}
