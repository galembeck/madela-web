import type { Order } from "@madela/api/orders/schemas/order-schemas";

export function countPieces({ items }: Order) {
  return items.reduce((sum, { quantity }) => sum + quantity, 0);
}
