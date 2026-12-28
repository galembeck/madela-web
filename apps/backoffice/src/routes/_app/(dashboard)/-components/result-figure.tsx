import { cn } from "@madela/ui/lib/utils";

export interface ResultFigureProps {
  className?: string;
  detail: string;
  label: string;
  operator?: "−" | "=";
  value: string;
}

export function ResultFigure({
  className,
  detail,
  label,
  operator,
  value,
}: ResultFigureProps) {
  return (
    <li className="flex items-center gap-3 xl:contents">
      <span className="text-input w-4.5 shrink-0 text-[28px]/8.5 font-medium xl:w-auto xl:empty:hidden">
        {operator}
      </span>

      <div className="grid grow grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 xl:flex xl:grow-0 xl:flex-col xl:items-start xl:gap-1.75">
        <span className="text-muted-foreground text-[13px]/4 font-medium">
          {label}
        </span>
        <span
          className={cn(
            "col-start-2 row-span-2 row-start-1 text-2xl/8.5 font-semibold whitespace-nowrap xl:text-[28px]/8.5",
            className
          )}
        >
          {value}
        </span>
        <span className="text-muted-foreground text-[13px]/4 font-medium">
          {detail}
        </span>
      </div>
    </li>
  );
}
