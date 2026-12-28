import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { useCallback, useState } from "react";

/** The product rows of the form. Each keeps its number, which names its fields, until it is removed. */
export function useOrderRows(items: Order["items"] = []) {
  const [rows, setRows] = useState(() =>
    items.length > 0
      ? items.map(({ productId, quantity }, row) => ({
          productId,
          quantity,
          row,
        }))
      : [{ productId: "", quantity: 1, row: 0 }]
  );

  const addRow = useCallback(() => {
    setRows((current) => [
      ...current,
      { productId: "", quantity: 1, row: (current.at(-1)?.row ?? 0) + 1 },
    ]);
  }, []);

  const removeRow = useCallback((removed: number) => {
    setRows((current) => current.filter(({ row }) => row !== removed));
  }, []);

  return { addRow, removeRow, rows };
}
