import { apiRequest } from "@madela/api/client/api-request";
import { orderSchema } from "@madela/api/orders/schemas/order-schemas";
import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";

export const openOrdersQuery = queryOptions({
  queryFn: ({ signal }) =>
    apiRequest("/orders", { schema: z.array(orderSchema), signal }),
  queryKey: ["orders", "open"],
});
