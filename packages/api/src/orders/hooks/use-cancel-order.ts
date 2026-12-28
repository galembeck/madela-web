import { cancelOrder } from "@madela/api/orders/requests/order-requests";
import { useStockMutation } from "@madela/api/query/use-stock-mutation";

export function useCancelOrder() {
  return useStockMutation(["orders", "cancel"], cancelOrder);
}
