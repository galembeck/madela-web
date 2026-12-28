import { openOrdersQuery } from "@madela/api/orders/queries/open-orders-query";
import { productDemandsQuery } from "@madela/api/orders/queries/product-demands-query";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { requirePermission } from "@/lib/route-guards";
import { ChannelTabs } from "@/routes/_app/orders/-components/channel-tabs";
import { OrdersHeader } from "@/routes/_app/orders/-components/orders-header";
import { OrdersTable } from "@/routes/_app/orders/-components/orders-table";
import { ordersSearchSchema } from "@/routes/_app/orders/-schemas/orders-search-schema";

export const Route = createFileRoute("/_app/orders/")({
  beforeLoad: requirePermission("ORDERS_VIEW"),
  component: OrdersPage,
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.ensureQueryData(openOrdersQuery),
      queryClient.ensureQueryData(productDemandsQuery),
    ]),
  validateSearch: ordersSearchSchema,
});

function OrdersPage() {
  const { channel } = Route.useSearch();
  const { data: openOrders } = useSuspenseQuery(openOrdersQuery);
  const { data: demands } = useSuspenseQuery(productDemandsQuery);
  const orders = useMemo(
    () =>
      channel
        ? openOrders.filter((order) => order.channel === channel)
        : openOrders,
    [channel, openOrders]
  );

  return (
    <div className="flex flex-col gap-9">
      <div className="flex flex-col gap-6">
        <OrdersHeader orders={orders} />
        <ChannelTabs current={channel} orders={openOrders} />
      </div>

      <OrdersTable demands={demands} orders={orders} />
    </div>
  );
}
