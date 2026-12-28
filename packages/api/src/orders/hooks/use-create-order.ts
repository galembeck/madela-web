import { createOrder } from "@madela/api/orders/requests/order-requests";
import { useStockMutation } from "@madela/api/query/use-stock-mutation";

export function useCreateOrder() {
  return useStockMutation(["orders", "create"], createOrder);
}
