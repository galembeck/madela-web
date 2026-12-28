import { shipOrder } from "@madela/api/orders/requests/order-requests";
import { useStockMutation } from "@madela/api/query/use-stock-mutation";

export function useShipOrder() {
  return useStockMutation(["orders", "ship"], shipOrder);
}
