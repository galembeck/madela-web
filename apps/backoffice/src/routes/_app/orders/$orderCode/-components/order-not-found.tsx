import { PageHeader } from "@/components/page-header";
import { BackToOrders } from "@/routes/_app/orders/$orderCode/-components/back-to-orders";

export function OrderNotFound() {
  return (
    <div className="flex flex-col gap-5">
      <BackToOrders />
      <PageHeader
        description="Ele pode ter sido enviado ou cancelado."
        title="Pedido não encontrado"
      />
    </div>
  );
}
