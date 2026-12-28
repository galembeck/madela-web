import { orderQuery } from "@madela/api/orders/queries/order-query";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { requirePermission } from "@/lib/route-guards";
import { ordersSearchSchema } from "@/routes/_app/orders/-schemas/orders-search-schema";
import { OrderHeader } from "@/routes/_app/orders/$orderId/-components/order-header";
import { OrderNotFound } from "@/routes/_app/orders/$orderId/-components/order-not-found";
import { OrderSummary } from "@/routes/_app/orders/$orderId/-components/order-summary";
import { ShippingDetails } from "@/routes/_app/orders/$orderId/-components/shipping-details";
import { findOrNotFound } from "@/utils/find-or-not-found";

export const Route = createFileRoute("/_app/orders/$orderId/")({
  beforeLoad: requirePermission("ORDERS_VIEW"),
  component: OrderPage,
  loader: ({ context, params }) =>
    findOrNotFound(
      context.queryClient.ensureQueryData(orderQuery(params.orderId))
    ),
  notFoundComponent: OrderNotFound,
  validateSearch: ordersSearchSchema,
});

function OrderPage() {
  const { orderId } = Route.useParams();
  const { data: order } = useSuspenseQuery(orderQuery(orderId));

  return (
    <div className="flex flex-col gap-9">
      <OrderHeader order={order} />

      <div className="grid items-start gap-6 xl:grid-cols-2">
        <OrderSummary order={order} />
        <ShippingDetails order={order} />
      </div>
    </div>
  );
}
