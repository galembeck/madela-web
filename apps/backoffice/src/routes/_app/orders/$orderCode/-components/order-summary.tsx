import { DetailList } from "@/routes/_app/orders/-components/detail-list";
import { OrderSituation } from "@/routes/_app/orders/-components/order-situation";
import type { Order } from "@/routes/_app/orders/-types/order";

export interface OrderSummaryProps {
  order: Order;
}

export function OrderSummary({ order }: OrderSummaryProps) {
  const { photo, pieces, product } = order;

  return (
    <section
      aria-label="Produto"
      className="bg-card flex flex-col gap-6 rounded-md border p-5 md:p-6"
    >
      <div className="flex items-center gap-4">
        <img
          alt=""
          className="size-24 shrink-0 rounded-md object-cover"
          height={96}
          src={photo}
          width={96}
        />

        <h2 className="text-xl/6 font-semibold">{product}</h2>
      </div>

      <DetailList
        details={[
          { label: "Peças", value: pieces },
          { label: "Situação", value: <OrderSituation order={order} /> },
        ]}
      />
    </section>
  );
}
