import {
  type ColumnFiltersState,
  functionalUpdate,
  type PaginationState,
  type Updater,
} from "@tanstack/react-table";
import { useCallback, useMemo, useState } from "react";

export interface DataTableView {
  filters: Record<string, string>;
  page: number;
  search: string;
}

export interface DataTableViewOptions {
  onViewChange?: (changes: Partial<DataTableView>) => void;
  pageSize?: number;
  view?: DataTableView;
}

export function useDataTableView({
  onViewChange,
  pageSize = Number.MAX_SAFE_INTEGER,
  view,
}: DataTableViewOptions) {
  const [localView, setLocalView] = useState<DataTableView>({
    filters: {},
    page: 1,
    search: "",
  });
  const { filters, page, search } = view ?? localView;

  const state = useMemo(
    () => ({
      columnFilters: Object.entries(filters).map(([id, value]) => ({
        id,
        value,
      })) as ColumnFiltersState,
      globalFilter: search,
      pagination: { pageIndex: page - 1, pageSize } as PaginationState,
    }),
    [filters, page, pageSize, search]
  );

  const change = useCallback(
    (changes: Partial<DataTableView>) => {
      if (onViewChange) {
        onViewChange(changes);
        return;
      }

      setLocalView((current) => ({ ...current, ...changes }));
    },
    [onViewChange]
  );

  const onColumnFiltersChange = useCallback(
    (updater: Updater<ColumnFiltersState>) => {
      const next = functionalUpdate(updater, state.columnFilters);

      change({
        filters: Object.fromEntries(
          next.map(({ id, value }) => [id, String(value)])
        ),
        page: 1,
      });
    },
    [change, state]
  );

  const onGlobalFilterChange = useCallback(
    (updater: Updater<string>) => {
      change({
        page: 1,
        search: functionalUpdate(updater, state.globalFilter),
      });
    },
    [change, state]
  );

  const onPaginationChange = useCallback(
    (updater: Updater<PaginationState>) => {
      change({
        page: functionalUpdate(updater, state.pagination).pageIndex + 1,
      });
    },
    [change, state]
  );

  return {
    onColumnFiltersChange,
    onGlobalFilterChange,
    onPaginationChange,
    state,
  };
}
