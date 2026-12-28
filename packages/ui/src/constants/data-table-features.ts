import { normalizeText } from "@madela/shared/utils/normalize-text";
import {
  columnFilteringFeature,
  constructFilterFn,
  createFilteredRowModel,
  createPaginatedRowModel,
  globalFilteringFeature,
  metaHelper,
  rowPaginationFeature,
  rowSelectionFeature,
  tableFeatures,
} from "@tanstack/react-table";

export interface DataTableColumnMeta {
  align?: "right";
  className?: string;
}

export const DATA_TABLE_FEATURES = tableFeatures({
  columnFilteringFeature,
  columnMeta: metaHelper<DataTableColumnMeta>(),
  filteredRowModel: createFilteredRowModel(),
  filterFns: {
    equalsText: constructFilterFn({
      filter: (value, selected) => value === selected,
      resolveDataValue: String,
    }),
    includesText: constructFilterFn({
      filter: (value, search) => value.includes(search),
      resolveDataValue: normalizeText,
      resolveFilterValue: normalizeText,
    }),
  },
  globalFilteringFeature,
  paginatedRowModel: createPaginatedRowModel(),
  rowPaginationFeature,
  rowSelectionFeature,
});

export type DataTableFeatures = typeof DATA_TABLE_FEATURES;
