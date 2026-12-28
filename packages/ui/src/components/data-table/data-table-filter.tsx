import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@madela/ui/components/dropdown-menu/dropdown-menu";
import type { DataTableFeatures } from "@madela/ui/constants/data-table-features";
import { cn } from "@madela/ui/lib/utils";
import type { ReactTable, RowData } from "@tanstack/react-table";
import { ChevronDownIcon } from "lucide-react";
import { useCallback } from "react";

export interface DataTableFilterOption {
  label: string;
  value: string;
}

export interface DataTableFilterProps<TData extends RowData> {
  columnId: string;
  label: string;
  options?: DataTableFilterOption[];
  table: ReactTable<DataTableFeatures, TData>;
}

export function DataTableFilter<TData extends RowData>({
  columnId,
  label,
  options,
  table,
}: DataTableFilterProps<TData>) {
  const column = table.getColumn(columnId);
  const selected = String(column?.getFilterValue() ?? "");
  const choices =
    options ??
    [
      ...new Set(
        table
          .getCoreRowModel()
          .rows.map((row) => String(row.getValue(columnId) ?? ""))
      ),
    ]
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }))
      .map((value) => ({ label: value, value }));
  const selectedLabel =
    choices.find(({ value }) => value === selected)?.label ?? selected;

  const handleSelect = useCallback(
    (value: string) => {
      column?.setFilterValue(value || undefined);
    },
    [column]
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "border-input hover:bg-muted focus-visible:outline-ring flex h-10 cursor-pointer items-center gap-2 rounded-md border px-3 text-[13px]/4 font-medium focus-visible:outline-2 focus-visible:outline-offset-2",
          selected && "border-primary text-primary"
        )}
      >
        {selected ? `${label}: ${selectedLabel}` : label}
        <ChevronDownIcon aria-hidden="true" className="size-4" />
      </DropdownMenuTrigger>

      <DropdownMenuContent className="max-h-80 overflow-y-auto">
        <DropdownMenuRadioGroup onValueChange={handleSelect} value={selected}>
          <DropdownMenuRadioItem value="">Todos</DropdownMenuRadioItem>
          {choices.map((choice) => (
            <DropdownMenuRadioItem key={choice.value} value={choice.value}>
              {choice.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
