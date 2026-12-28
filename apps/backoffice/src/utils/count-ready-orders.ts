import type { Order } from "@madela/api/orders/schemas/order-schemas";

export function countReadyOrders(orders: Order[]) {
  return orders.filter(({ situation }) => situation === "READY").length;
}
