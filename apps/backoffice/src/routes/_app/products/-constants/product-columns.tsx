import type { Product } from "@madela/api/products/schemas/product-schemas";
import type { DataTableFeatures } from "@madela/ui/constants/data-table-features";
import { cn } from "@madela/ui/lib/utils";
import { createColumnHelper } from "@tanstack/react-table";
import { ProductName } from "@/routes/_app/products/-components/product-name";
import { getStockLevel } from "@/routes/_app/products/-utils/get-stock-level";
import { getWoodText } from "@/routes/_app/products/-utils/get-wood-text";

const column = createColumnHelper<DataTableFeatures, Product>();

export const PRODUCT_COLUMNS = column.columns([
  column.accessor("name", {
    cell: ({ row }) => <ProductName product={row.original} />,
    header: "Produto",
  }),
  column.accessor(getStockLevel, {
    cell: ({ row }) => (
      <span
        className={cn(
          "font-semibold",
          getStockLevel(row.original) === "low" && "text-destructive"
        )}
      >
        {row.original.stock}
      </span>
    ),
    enableGlobalFilter: false,
    header: "Pronto",
    id: "stock",
    meta: { align: "right", className: "md:w-24" },
  }),
  column.accessor("minimumStock", {
    enableGlobalFilter: false,
    header: "Mínimo",
    meta: { align: "right", className: "md:w-24" },
  }),
  column.accessor(getWoodText, {
    enableGlobalFilter: false,
    header: "Madeira por peça",
    id: "wood",
    meta: { className: "md:w-56 md:pl-8 md:whitespace-nowrap" },
  }),
]);
