import type { Product } from "@madela/api/products/schemas/product-schemas";

export function getProductName({ name }: Product) {
  return name;
}
