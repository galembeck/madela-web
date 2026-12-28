import {
  DataTableFilter,
  type DataTableFilterOption,
} from "@madela/ui/components/data-table/data-table-filter";
import { DataTableHeader } from "@madela/ui/components/data-table/data-table-header";
import { DataTablePagination } from "@madela/ui/components/data-table/data-table-pagination";
import { DataTableRow } from "@madela/ui/components/data-table/data-table-row";
import { DataTableSearch } from "@madela/ui/components/data-table/data-table-search";
import {
  DATA_TABLE_FEATURES,
  type DataTableFeatures,
} from "@madela/ui/constants/data-table-features";
import {
  type DataTableView,
  useDataTableView,
} from "@madela/ui/hooks/use-data-table-view";
import { cn } from "@madela/ui/lib/utils";
import {
  type RowData,
  type TableOptions,
  useTable,
} from "@tanstack/react-table";
import { type ReactNode, useEffect, useId } from "react";

export interface DataTableProps<TData extends RowData> {
  columns: TableOptions<DataTableFeatures, TData>["columns"];
  data: TData[];
  emptyMessage: string;
  filters?: {
    columnId: string;
    label: string;
    options?: DataTableFilterOption[];
  }[];
  getRowId: (row: TData) => string;
  onViewChange?: (changes: Partial<DataTableView>) => void;
  pageSize?: number;
  renderActions?: (row: TData) => ReactNode;
  renderSelection?: (rows: TData[]) => ReactNode;
  searchLabel?: string;
  title: string;
  toolbar?: ReactNode;
  view?: DataTableView;
}

export function DataTable<TData extends RowData>({
  columns,
  data,
  emptyMessage,
  filters = [],
  getRowId,
  onViewChange,
  pageSize,
  renderActions,
  renderSelection,
  searchLabel,
  title,
  toolbar,
  view,
}: DataTableProps<TData>) {
  const titleId = useId();
  const viewState = useDataTableView({ onViewChange, pageSize, view });
  const table = useTable({
    autoResetPageIndex: false,
    columns,
    data,
    defaultColumn: { filterFn: "equalsText" },
    enableRowSelection: Boolean(renderSelection),
    features: DATA_TABLE_FEATURES,
    getRowId,
    globalFilterFn: "includesText",
    ...viewState,
  });
  const { rows } = table.getRowModel();
  const selectedRows = table.getFilteredSelectedRowModel().rows;

  const lastPageIndex = Math.max(table.getPageCount() - 1, 0);

  useEffect(() => {
    if (table.state.pagination.pageIndex > lastPageIndex) {
      table.setPageIndex(lastPageIndex);
    }
  }, [lastPageIndex, table]);

  return (
    <section
      aria-labelledby={titleId}
      className="bg-card min-w-0 rounded-md border"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b px-4 py-4.5 md:px-6">
        <h2 className="text-xl/6 font-semibold" id={titleId}>
          {title}
        </h2>

        <div
          className={cn(
            "flex flex-wrap items-center gap-2.5",
            (searchLabel || filters.length > 0) && "max-md:w-full"
          )}
        >
          {searchLabel ? (
            <DataTableSearch label={searchLabel} table={table} />
          ) : null}
          {filters.map(({ columnId, label, options }) => (
            <DataTableFilter
              columnId={columnId}
              key={columnId}
              label={label}
              options={options}
              table={table}
            />
          ))}
          {toolbar}
        </div>
      </div>

      {renderSelection && selectedRows.length > 0 ? (
        <div className="bg-accent flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b px-4 py-2.5 md:px-6">
          <p className="text-sm font-medium" role="status">
            {selectedRows.length}{" "}
            {selectedRows.length === 1 ? "selecionado" : "selecionados"}
          </p>
          {renderSelection(selectedRows.map((row) => row.original))}
        </div>
      ) : null}

      <div className="md:overflow-x-auto">
        <table
          aria-labelledby={titleId}
          className="block w-full border-separate border-spacing-0 text-sm/4.25 font-medium md:table"
        >
          <DataTableHeader
            hasActions={Boolean(renderActions)}
            isSelectable={Boolean(renderSelection)}
            table={table}
          />

          <tbody className="block md:table-row-group md:[&>tr:last-child>td]:border-b-0">
            {rows.map((row) => (
              <DataTableRow
                isSelectable={Boolean(renderSelection)}
                key={row.id}
                renderActions={renderActions}
                row={row}
              />
            ))}
          </tbody>
        </table>
      </div>

      {rows.length === 0 ? (
        <p
          className="text-muted-foreground px-4 py-10 text-center text-sm font-medium"
          role="status"
        >
          {data.length === 0
            ? emptyMessage
            : "Nada encontrado. Tente outra busca ou outro filtro."}
        </p>
      ) : null}

      {pageSize ? <DataTablePagination table={table} /> : null}
    </section>
  );
}
