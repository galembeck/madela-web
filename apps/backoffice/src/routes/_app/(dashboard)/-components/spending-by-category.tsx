import { formatCurrency, formatNumber } from "@madela/shared/utils/format";
import { cn } from "@madela/ui/lib/utils";
import { SectionHeader } from "@/routes/_app/(dashboard)/-components/section-header";
import { SPENDING_KINDS } from "@/routes/_app/(dashboard)/-constants/spending-kinds";
import type { SpendingCategory } from "@/routes/_app/(dashboard)/-types/dashboard";

export interface SpendingByCategoryProps {
  categories: SpendingCategory[];
}

export function SpendingByCategory({ categories }: SpendingByCategoryProps) {
  const total = categories.reduce((sum, { amount }) => sum + amount, 0);
  const highest = Math.max(...categories.map(({ amount }) => amount));

  return (
    <section className="flex min-w-0 flex-col gap-4.5">
      <SectionHeader title={`${formatCurrency(total, 0)} em gastos`}>
        <ul className="text-muted-foreground flex gap-4 text-[13px]/4 font-medium">
          {Object.values(SPENDING_KINDS).map(({ color, pluralLabel }) => (
            <li className="flex items-center gap-1.75" key={pluralLabel}>
              <span aria-hidden="true" className={cn("size-3", color)} />
              {pluralLabel}
            </li>
          ))}
        </ul>
      </SectionHeader>

      <ul className="flex flex-col gap-2.75">
        {categories.map(({ amount, kind, name }) => (
          <li
            className="grid grid-cols-[7.5rem_1fr_3rem] items-center gap-x-1 text-sm/5.5 font-medium sm:grid-cols-[8.25rem_1fr_4.75rem]"
            key={name}
          >
            <span>
              {name}
              <span className="sr-only">, {SPENDING_KINDS[kind].label}</span>
            </span>
            <span
              aria-hidden="true"
              className={cn("h-4", SPENDING_KINDS[kind].color)}
              style={{ width: `${(amount / highest) * 100}%` }}
            />
            <span className="text-right font-semibold">
              {formatNumber(amount)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
