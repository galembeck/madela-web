import type { Order } from "@madela/api/orders/schemas/order-schemas";

export function getOrderSearchText({ code, items }: Order) {
  return [...items.map(({ productName }) => productName), code].join(" ");
}
