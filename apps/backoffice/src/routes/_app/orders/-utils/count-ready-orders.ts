import type { Order } from "@/routes/_app/orders/-types/order";

export function countReadyOrders(orders: Order[]) {
  return orders.filter(({ status }) => status === "ready").length;
}
