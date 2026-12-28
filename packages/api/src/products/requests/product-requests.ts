import { apiRequest } from "@madela/api/client/api-request";
import {
  type Product,
  type ProductInput,
  productSchema,
} from "@madela/api/products/schemas/product-schemas";

export function createProduct(input: ProductInput) {
  return apiRequest("/products", {
    body: input,
    method: "POST",
    schema: productSchema,
  });
}

export function updateProduct({ id, ...input }: Product) {
  return apiRequest(`/products/${id}`, {
    body: input,
    method: "PUT",
    schema: productSchema,
  });
}
