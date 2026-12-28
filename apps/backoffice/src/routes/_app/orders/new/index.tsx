import { useCreateOrder } from "@madela/api/orders/hooks/use-create-order";
import { productsQuery } from "@madela/api/products/queries/products-query";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { requirePermission } from "@/lib/route-guards";
import { OrderForm } from "@/routes/_app/orders/-components/order-form";
import { ordersSearchSchema } from "@/routes/_app/orders/-schemas/orders-search-schema";

export const Route = createFileRoute("/_app/orders/new/")({
  beforeLoad: requirePermission("ORDERS_EDIT"),
  component: NewOrderPage,
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  validateSearch: ordersSearchSchema,
});

function NewOrderPage() {
  const { data: products } = useSuspenseQuery(productsQuery);
  const { mutateAsync } = useCreateOrder();

  return (
    <OrderForm onSave={mutateAsync} products={products} title="Novo pedido" />
  );
}
