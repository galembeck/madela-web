import { DataTableCheckbox } from "@madela/ui/components/data-table/data-table-checkbox";
import type { DataTableFeatures } from "@madela/ui/constants/data-table-features";
import { cn } from "@madela/ui/lib/utils";
import {
  FlexRender,
  type ReactTable,
  type RowData,
} from "@tanstack/react-table";

export interface DataTableHeaderProps<TData extends RowData> {
  hasActions: boolean;
  isSelectable: boolean;
  table: ReactTable<DataTableFeatures, TData>;
}

export function DataTableHeader<TData extends RowData>({
  hasActions,
  isSelectable,
  table,
}: DataTableHeaderProps<TData>) {
  return (
    <thead className="text-muted-foreground hidden text-[13px]/4 md:table-header-group">
      {table.getHeaderGroups().map((group) => (
        <tr key={group.id}>
          {isSelectable ? (
            <th className="h-11 w-px border-b pr-1 pl-6" scope="col">
              <DataTableCheckbox
                checked={table.getIsAllPageRowsSelected()}
                indeterminate={
                  table.getIsSomePageRowsSelected() &&
                  !table.getIsAllPageRowsSelected()
                }
                label="Selecionar todos desta página"
                onChange={table.getToggleAllPageRowsSelectedHandler()}
              />
            </th>
          ) : null}

          {group.headers.map((header) => {
            const { meta } = header.column.columnDef;

            return (
              <th
                className={cn(
                  "h-11 border-b px-3 text-left font-medium whitespace-nowrap first:pl-6 last:pr-6",
                  meta?.align === "right" && "text-right",
                  meta?.className
                )}
                key={header.id}
                scope="col"
              >
                <FlexRender header={header} />
              </th>
            );
          })}

          {hasActions ? (
            <th
              className="bg-card sticky right-0 h-11 w-px border-b border-l px-6 text-center font-medium"
              scope="col"
            >
              Ações
            </th>
          ) : null}
        </tr>
      ))}
    </thead>
  );
}
