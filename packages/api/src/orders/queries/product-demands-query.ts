import { apiRequest } from "@madela/api/client/api-request";
import { productDemandSchema } from "@madela/api/orders/schemas/order-schemas";
import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";

export const productDemandsQuery = queryOptions({
  queryFn: ({ signal }) =>
    apiRequest("/orders/demands", {
      schema: z.array(productDemandSchema),
      signal,
    }),
  queryKey: ["orders", "demands"],
});
