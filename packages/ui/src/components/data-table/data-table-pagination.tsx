import { getPageNumbers } from "@madela/shared/utils/get-page-numbers";
import { Button } from "@madela/ui/components/button/button";
import { DataTablePageButton } from "@madela/ui/components/data-table/data-table-page-button";
import type { DataTableFeatures } from "@madela/ui/constants/data-table-features";
import type { ReactTable, RowData } from "@tanstack/react-table";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useCallback } from "react";

export interface DataTablePaginationProps<TData extends RowData> {
  table: ReactTable<DataTableFeatures, TData>;
}

export function DataTablePagination<TData extends RowData>({
  table,
}: DataTablePaginationProps<TData>) {
  const current = table.state.pagination.pageIndex + 1;
  const pages = getPageNumbers(current, Math.max(table.getPageCount(), 1));

  const goToPrevious = useCallback(() => {
    table.previousPage();
  }, [table]);

  const goToNext = useCallback(() => {
    table.nextPage();
  }, [table]);

  const goToPage = useCallback(
    (page: number) => {
      table.setPageIndex(page - 1);
    },
    [table]
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t px-4 py-3.5 md:px-6">
      <p className="text-muted-foreground text-sm font-medium" role="status">
        Total:{" "}
        <span className="text-primary font-semibold">
          {table.getRowCount()}
        </span>
      </p>

      <nav aria-label="Páginas" className="flex items-center gap-1">
        <Button
          aria-label="Página anterior"
          className="text-primary size-8"
          disabled={!table.getCanPreviousPage()}
          onClick={goToPrevious}
          size="icon"
          variant="ghost"
        >
          <ChevronLeftIcon aria-hidden="true" className="size-4.5" />
        </Button>

        {pages.map((page, index) => (
          <span className="flex items-center gap-1" key={page}>
            {page - (pages[index - 1] ?? page) > 1 ? (
              <span aria-hidden="true" className="text-muted-foreground w-4">
                …
              </span>
            ) : null}
            <DataTablePageButton
              isCurrent={page === current}
              onSelect={goToPage}
              page={page}
            />
          </span>
        ))}

        <Button
          aria-label="Próxima página"
          className="text-primary size-8"
          disabled={!table.getCanNextPage()}
          onClick={goToNext}
          size="icon"
          variant="ghost"
        >
          <ChevronRightIcon aria-hidden="true" className="size-4.5" />
        </Button>
      </nav>
    </div>
  );
}
