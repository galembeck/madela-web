import { formatShortDate } from "@madela/shared/utils/format";
import { Link } from "@tanstack/react-router";
import { ProductCell } from "@/components/product-cell";
import type { Order } from "@/routes/_app/orders/-types/order";
import { getOrderSlug } from "@/routes/_app/orders/-utils/get-order-slug";

export interface OrderProductProps {
  order: Order;
}

export function OrderProduct({ order }: OrderProductProps) {
  return (
    <ProductCell
      detail={`${order.code}, ${formatShortDate(order.date)}`}
      photo={order.photo}
    >
      <Link
        className="focus-visible:outline-ring rounded-md font-semibold hover:underline focus-visible:outline-2"
        params={{ orderCode: getOrderSlug(order) }}
        search={true}
        to="/orders/$orderCode"
      >
        {order.product}
      </Link>
    </ProductCell>
  );
}
