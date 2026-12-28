import type { DataTableView } from "@madela/ui/hooks/use-data-table-view";
import {
  type OrdersSearch,
  ordersSearchSchema,
} from "@/routes/_app/orders/-schemas/orders-search-schema";

export function applyViewChanges(
  current: OrdersSearch,
  { filters, page, search }: Partial<DataTableView>
) {
  const next: Record<string, unknown> = { ...current };

  if (filters) {
    next.situation = filters.situation;
  }

  if (page !== undefined) {
    next.page = page > 1 ? page : undefined;
  }

  if (search !== undefined) {
    next.search = search || undefined;
  }

  return ordersSearchSchema.parse(next);
}
