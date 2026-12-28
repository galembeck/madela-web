import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { formatShortDate } from "@madela/shared/utils/format";
import { Link } from "@tanstack/react-router";
import { ProductCell } from "@/components/product-cell";

export interface OrderProductProps {
  order: Order;
}

export function OrderProduct({ order }: OrderProductProps) {
  const { code, id, items, orderedOn } = order;
  const [first, ...others] = items;

  return (
    <ProductCell
      detail={`${code}, ${formatShortDate(orderedOn)}`}
      photo={first?.photoUrl ?? null}
    >
      <Link
        className="focus-visible:outline-ring rounded-md font-semibold hover:underline focus-visible:outline-2"
        params={{ orderId: id }}
        search={true}
        to="/orders/$orderId"
      >
        {first?.productName}
        {others.length > 0 ? (
          <span className="text-muted-foreground"> +{others.length}</span>
        ) : null}
      </Link>
    </ProductCell>
  );
}
