import { apiRequest } from "@madela/api/client/api-request";
import { productSchema } from "@madela/api/products/schemas/product-schemas";
import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";

export const productsQuery = queryOptions({
  queryFn: ({ signal }) =>
    apiRequest("/products", { schema: z.array(productSchema), signal }),
  queryKey: ["products", "list"],
});
