import { createFileRoute, notFound } from "@tanstack/react-router";
import { requirePermission } from "@/lib/route-guards";
import { OPEN_ORDERS } from "@/routes/_app/orders/-constants/orders-data";
import { ordersSearchSchema } from "@/routes/_app/orders/-schemas/orders-search-schema";
import { getOrderSlug } from "@/routes/_app/orders/-utils/get-order-slug";
import { OrderHeader } from "@/routes/_app/orders/$orderCode/-components/order-header";
import { OrderNotFound } from "@/routes/_app/orders/$orderCode/-components/order-not-found";
import { OrderSummary } from "@/routes/_app/orders/$orderCode/-components/order-summary";
import { ShippingDetails } from "@/routes/_app/orders/$orderCode/-components/shipping-details";

export const Route = createFileRoute("/_app/orders/$orderCode/")({
  beforeLoad: requirePermission("ORDERS_VIEW"),
  component: OrderPage,
  loader: ({ params }) => {
    const order = OPEN_ORDERS.find(
      (item) => getOrderSlug(item) === params.orderCode
    );

    if (!order) {
      throw notFound();
    }

    return order;
  },
  notFoundComponent: OrderNotFound,
  validateSearch: ordersSearchSchema,
});

function OrderPage() {
  const order = Route.useLoaderData();

  return (
    <div className="flex flex-col gap-9">
      <OrderHeader order={order} />

      <div className="grid items-start gap-6 xl:grid-cols-2">
        <OrderSummary order={order} />
        <ShippingDetails shipping={order.shipping} />
      </div>
    </div>
  );
}
