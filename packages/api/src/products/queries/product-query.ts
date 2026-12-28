import { apiRequest } from "@madela/api/client/api-request";
import { productSchema } from "@madela/api/products/schemas/product-schemas";
import { queryOptions } from "@tanstack/react-query";

export function productQuery(id: string) {
  return queryOptions({
    queryFn: ({ signal }) =>
      apiRequest(`/products/${id}`, { schema: productSchema, signal }),
    queryKey: ["products", "detail", id],
  });
}
