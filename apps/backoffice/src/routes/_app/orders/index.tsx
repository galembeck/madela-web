import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { requirePermission } from "@/lib/route-guards";
import { ChannelTabs } from "@/routes/_app/orders/-components/channel-tabs";
import { OrdersHeader } from "@/routes/_app/orders/-components/orders-header";
import { OrdersTable } from "@/routes/_app/orders/-components/orders-table";
import {
  OPEN_ORDERS,
  PRODUCT_DEMANDS,
} from "@/routes/_app/orders/-constants/orders-data";
import { ordersSearchSchema } from "@/routes/_app/orders/-schemas/orders-search-schema";

export const Route = createFileRoute("/_app/orders/")({
  beforeLoad: requirePermission("ORDERS_VIEW"),
  component: OrdersPage,
  validateSearch: ordersSearchSchema,
});

function OrdersPage() {
  const { channel } = Route.useSearch();
  const orders = useMemo(
    () =>
      channel
        ? OPEN_ORDERS.filter((order) => order.channel === channel)
        : OPEN_ORDERS,
    [channel]
  );

  return (
    <div className="flex flex-col gap-9">
      <div className="flex flex-col gap-6">
        <OrdersHeader orders={orders} />
        <ChannelTabs current={channel} orders={OPEN_ORDERS} />
      </div>

      <OrdersTable demands={PRODUCT_DEMANDS} orders={orders} />
    </div>
  );
}
