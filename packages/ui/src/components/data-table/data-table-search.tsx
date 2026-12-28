import type { DataTableFeatures } from "@madela/ui/constants/data-table-features";
import { SEARCH_DELAY_MS } from "@madela/ui/constants/data-table-search";
import type { ReactTable, RowData } from "@tanstack/react-table";
import { SearchIcon } from "lucide-react";
import { type ChangeEvent, useCallback, useEffect, useState } from "react";

export interface DataTableSearchProps<TData extends RowData> {
  label: string;
  table: ReactTable<DataTableFeatures, TData>;
}

export function DataTableSearch<TData extends RowData>({
  label,
  table,
}: DataTableSearchProps<TData>) {
  const applied = String(table.state.globalFilter ?? "");
  const [text, setText] = useState(applied);
  const [previous, setPrevious] = useState(applied);
  const [sent, setSent] = useState(applied);

  if (applied !== previous) {
    setPrevious(applied);

    if (applied !== sent) {
      setSent(applied);
      setText(applied);
    }
  }

  const apply = useCallback(() => {
    if (text !== sent) {
      setSent(text);
      table.setGlobalFilter(text);
    }
  }, [sent, table, text]);

  useEffect(() => {
    const timeout = setTimeout(apply, SEARCH_DELAY_MS);
    return () => clearTimeout(timeout);
  }, [apply]);

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value);
  }, []);

  return (
    <div className="relative max-md:w-full">
      <SearchIcon
        aria-hidden="true"
        className="text-muted-foreground pointer-events-none absolute inset-y-0 left-3 my-auto size-4"
      />
      <input
        aria-label={label}
        className="border-input bg-card placeholder:text-muted-foreground focus-visible:border-ring focus-visible:inset-ring-ring h-10 w-full rounded-md border pr-3 pl-9.5 text-base/5 font-medium outline-none focus-visible:inset-ring-1 md:w-60 md:text-[13px]/5"
        onBlur={apply}
        onChange={handleChange}
        placeholder={label}
        type="search"
        value={text}
      />
    </div>
  );
}
