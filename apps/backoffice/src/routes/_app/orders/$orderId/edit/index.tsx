import { useUpdateOrder } from "@madela/api/orders/hooks/use-update-order";
import { orderQuery } from "@madela/api/orders/queries/order-query";
import type { OrderInput } from "@madela/api/orders/schemas/order-schemas";
import { productsQuery } from "@madela/api/products/queries/products-query";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { useCallback } from "react";
import { requirePermission } from "@/lib/route-guards";
import { OrderForm } from "@/routes/_app/orders/-components/order-form";
import { ordersSearchSchema } from "@/routes/_app/orders/-schemas/orders-search-schema";
import { OrderNotFound } from "@/routes/_app/orders/$orderId/-components/order-not-found";
import { findOrNotFound } from "@/utils/find-or-not-found";

export const Route = createFileRoute("/_app/orders/$orderId/edit/")({
  beforeLoad: requirePermission("ORDERS_EDIT"),
  component: EditOrderPage,
  // The form must start from what is saved now, not from an earlier visit.
  gcTime: 0,
  loader: async ({ context: { queryClient }, params }) => {
    const [order] = await Promise.all([
      findOrNotFound(
        queryClient.fetchQuery({
          ...orderQuery(params.orderId),
          staleTime: 0,
        })
      ),
      queryClient.ensureQueryData(productsQuery),
    ]);

    if (order.status !== "OPEN") {
      throw redirect({
        params,
        search: true,
        to: "/orders/$orderId",
      });
    }

    return order;
  },
  notFoundComponent: OrderNotFound,
  validateSearch: ordersSearchSchema,
});

function EditOrderPage() {
  const order = Route.useLoaderData();
  const { data: products } = useSuspenseQuery(productsQuery);
  const { mutateAsync } = useUpdateOrder();

  const save = useCallback(
    (input: OrderInput) => mutateAsync({ id: order.id, input }),
    [mutateAsync, order.id]
  );

  return (
    <OrderForm
      onSave={save}
      order={order}
      products={products}
      title={`Editar pedido ${order.code}`}
    />
  );
}
