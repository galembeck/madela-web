import { updateProduct } from "@madela/api/products/requests/product-requests";
import { useStockMutation } from "@madela/api/query/use-stock-mutation";

export function useUpdateProduct() {
  return useStockMutation(["products", "update"], updateProduct);
}
