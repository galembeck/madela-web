import { createProduct } from "@madela/api/products/requests/product-requests";
import { useStockMutation } from "@madela/api/query/use-stock-mutation";

export function useCreateProduct() {
  return useStockMutation(["products", "create"], createProduct);
}
