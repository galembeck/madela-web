import type { DataTableView } from "@madela/ui/hooks/use-data-table-view";
import { getRouteApi } from "@tanstack/react-router";
import { useCallback, useMemo } from "react";
import { productsSearchSchema } from "@/routes/_app/products/-schemas/products-search-schema";

export function useProductsView() {
  const route = getRouteApi("/_app/products/");
  const navigate = route.useNavigate();
  const { level, page = 1, search = "" } = route.useSearch();

  const view = useMemo(() => {
    const filters: DataTableView["filters"] = level ? { stock: level } : {};
    return { filters, page, search };
  }, [level, page, search]);

  const changeView = useCallback(
    (changes: Partial<DataTableView>) => {
      const next = { ...view, ...changes };

      navigate({
        replace: true,
        resetScroll: false,
        search: productsSearchSchema.parse({
          level: next.filters.stock,
          page: next.page > 1 ? next.page : undefined,
          search: next.search || undefined,
        }),
      });
    },
    [navigate, view]
  );

  return { changeView, view };
}
