import type { DataTableView } from "@madela/ui/hooks/use-data-table-view";
import { getRouteApi } from "@tanstack/react-router";
import { useCallback, useMemo } from "react";
import { applyViewChanges } from "@/routes/_app/orders/-utils/apply-view-changes";

export function useOrdersView() {
  const route = getRouteApi("/_app/orders/");
  const navigate = route.useNavigate();
  const { page = 1, search = "", situation } = route.useSearch();

  const view = useMemo(() => {
    const filters: DataTableView["filters"] = situation ? { situation } : {};
    return { filters, page, search };
  }, [page, search, situation]);

  const changeView = useCallback(
    (changes: Partial<DataTableView>) => {
      navigate({
        replace: true,
        resetScroll: false,
        search: (current) => applyViewChanges(current, changes),
      });
    },
    [navigate]
  );

  return { changeView, view };
}
