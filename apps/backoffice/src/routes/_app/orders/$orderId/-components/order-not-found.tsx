import { PageHeader } from "@/components/page-header";
import { BackToOrders } from "@/routes/_app/orders/-components/back-to-orders";

export function OrderNotFound() {
  return (
    <div className="flex flex-col gap-5">
      <BackToOrders />
      <PageHeader
        description="Confira o endereço ou procure o pedido na lista."
        title="Pedido não encontrado"
      />
    </div>
  );
}
