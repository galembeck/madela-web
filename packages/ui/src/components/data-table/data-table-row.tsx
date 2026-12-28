import { DataTableCheckbox } from "@madela/ui/components/data-table/data-table-checkbox";
import type { DataTableFeatures } from "@madela/ui/constants/data-table-features";
import { cn } from "@madela/ui/lib/utils";
import { FlexRender, type Row, type RowData } from "@tanstack/react-table";
import type { ReactNode } from "react";

export interface DataTableRowProps<TData extends RowData> {
  isSelectable: boolean;
  renderActions?: (row: TData) => ReactNode;
  row: Row<DataTableFeatures, TData>;
}

export function DataTableRow<TData extends RowData>({
  isSelectable,
  renderActions,
  row,
}: DataTableRowProps<TData>) {
  return (
    <tr className="flex flex-wrap items-center gap-x-3 gap-y-3 border-b px-4 py-4 last:border-b-0 md:table-row">
      {isSelectable ? (
        <td className="md:border-b md:pr-1 md:pl-6">
          <DataTableCheckbox
            checked={row.getIsSelected()}
            label={`Selecionar ${row.id}`}
            onChange={row.getToggleSelectedHandler()}
          />
        </td>
      ) : null}

      {row.getAllCells().map((cell, index) => {
        const { header, meta } = cell.column.columnDef;
        const isMain = index === 0;

        return (
          <td
            className={cn(
              "md:h-12 md:border-b md:px-3 md:py-2 md:first:pl-6 md:last:pr-6",
              isMain
                ? "min-w-0 flex-1"
                : "order-last flex w-full items-center justify-between gap-4 md:table-cell",
              meta?.align === "right" && "md:text-right",
              meta?.className
            )}
            key={cell.id}
          >
            {!isMain && typeof header === "string" ? (
              <span className="text-muted-foreground text-[13px]/4 md:hidden">
                {header}
              </span>
            ) : null}
            <FlexRender cell={cell} />
          </td>
        );
      })}

      {renderActions ? (
        <td className="bg-card md:sticky md:right-0 md:border-b md:border-l md:px-4">
          <div className="flex items-center justify-center gap-1">
            {renderActions(row.original)}
          </div>
        </td>
      ) : null}
    </tr>
  );
}
