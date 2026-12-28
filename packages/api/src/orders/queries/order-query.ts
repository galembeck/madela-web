import { apiRequest } from "@madela/api/client/api-request";
import { orderSchema } from "@madela/api/orders/schemas/order-schemas";
import { queryOptions } from "@tanstack/react-query";

export function orderQuery(id: string) {
  return queryOptions({
    queryFn: ({ signal }) =>
      apiRequest(`/orders/${id}`, { schema: orderSchema, signal }),
    queryKey: ["orders", "detail", id],
  });
}
