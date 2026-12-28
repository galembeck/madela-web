import type { Order } from "@/routes/_app/orders/-types/order";

export function getOrderCode(order: Order) {
  return order.code;
}
