import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { DetailList } from "@/components/detail-list";
import { ProductPhoto } from "@/components/product-photo";
import { OrderSituation } from "@/routes/_app/orders/-components/order-situation";
import { countPieces } from "@/routes/_app/orders/-utils/count-pieces";

export interface OrderSummaryProps {
  order: Order;
}

export function OrderSummary({ order }: OrderSummaryProps) {
  return (
    <section
      aria-label="Produtos"
      className="bg-card flex flex-col gap-6 rounded-md border p-5 md:p-6"
    >
      <ul className="flex flex-col gap-5">
        {order.items.map(({ photoUrl, productId, productName, quantity }) => (
          <li className="flex items-center gap-4" key={productId}>
            <ProductPhoto className="size-24" src={photoUrl} />

            <div className="flex min-w-0 flex-col gap-1.5">
              <h2 className="text-xl/6 font-semibold">{productName}</h2>
              <p className="text-muted-foreground text-sm font-medium">
                {quantity} {quantity === 1 ? "peça" : "peças"}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <DetailList
        details={[
          { label: "Total de peças", value: countPieces(order) },
          { label: "Situação", value: <OrderSituation order={order} /> },
        ]}
      />
    </section>
  );
}
