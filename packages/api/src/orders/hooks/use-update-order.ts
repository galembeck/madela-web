import { updateOrder } from "@madela/api/orders/requests/order-requests";
import { useStockMutation } from "@madela/api/query/use-stock-mutation";

export function useUpdateOrder() {
  return useStockMutation(["orders", "update"], updateOrder);
}
