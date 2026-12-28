import { formatNumber } from "@madela/shared/utils/format";
import { cn } from "@madela/ui/lib/utils";
import type { LossHistory } from "@/routes/_app/(dashboard)/-types/dashboard";

export interface LossChartProps {
  history: LossHistory;
}

export function LossChart({ history }: LossChartProps) {
  const { goal, months } = history;
  const highest = Math.max(goal, ...months.map(({ percent }) => percent));
  const current = months.at(-1)?.month;

  return (
    <div className="relative pt-5">
      <ol aria-label="Perda por mês, em %" className="flex gap-4.5">
        {months.map(({ month, percent }) => (
          <li
            className={cn(
              "flex min-w-0 flex-1 flex-col gap-2.25 text-center text-xs/3.75 font-medium",
              month === current ? "font-semibold" : "text-muted-foreground"
            )}
            key={month}
          >
            <div className="flex h-28.5 items-end">
              <div
                className={cn(
                  "relative w-full",
                  month === current ? "bg-copper" : "bg-copper-light"
                )}
                style={{ height: `${(percent / highest) * 100}%` }}
              >
                <span className="absolute inset-x-0 bottom-full pb-1.25">
                  {formatNumber(percent, 1)}
                </span>
              </div>
            </div>
            {month}
          </li>
        ))}
      </ol>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-5 h-28.5"
      >
        <div
          className="border-foreground absolute inset-x-0 border-t-[1.5px] border-dashed"
          style={{ bottom: `${(goal / highest) * 100}%` }}
        />
      </div>
    </div>
  );
}
