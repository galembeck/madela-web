import type { Product } from "@madela/api/products/schemas/product-schemas";
import type { StockLevel } from "@/routes/_app/products/-constants/stock-levels";

export function getStockLevel({ minimumStock, stock }: Product): StockLevel {
  return stock < minimumStock ? "low" : "ok";
}
