import type { Product } from "@madela/api/products/schemas/product-schemas";
import { cn } from "@madela/ui/lib/utils";
import { ProductCell } from "@/components/product-cell";
import { STOCK_LEVELS } from "@/routes/_app/products/-constants/stock-levels";
import { getStockLevel } from "@/routes/_app/products/-utils/get-stock-level";

export interface ProductNameProps {
  product: Product;
}

export function ProductName({ product }: ProductNameProps) {
  const level = getStockLevel(product);

  return (
    <ProductCell
      detail={
        <span className={cn(level === "low" && "text-destructive")}>
          {STOCK_LEVELS[level]}
        </span>
      }
      photo={product.photoUrl}
    >
      <span className="font-semibold">{product.name}</span>
    </ProductCell>
  );
}
