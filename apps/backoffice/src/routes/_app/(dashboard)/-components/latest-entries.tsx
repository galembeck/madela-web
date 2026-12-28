import { formatCurrency, formatShortDate } from "@madela/shared/utils/format";
import { SectionHeader } from "@/routes/_app/(dashboard)/-components/section-header";
import { SectionLink } from "@/routes/_app/(dashboard)/-components/section-link";
import { SPENDING_KINDS } from "@/routes/_app/(dashboard)/-constants/spending-kinds";
import type { LedgerEntry } from "@/routes/_app/(dashboard)/-types/dashboard";

export interface LatestEntriesProps {
  entries: LedgerEntry[];
}

export function LatestEntries({ entries }: LatestEntriesProps) {
  return (
    <section className="flex min-w-0 flex-col gap-3">
      <SectionHeader title="Últimos lançamentos">
        <SectionLink to="/expenses">Ver todos</SectionLink>
      </SectionHeader>

      <ul>
        {entries.map(({ amount, date, description, dueDate, id, kind }) => (
          <li
            className="text-muted-foreground flex items-center border-b py-3 text-[13px]/4 font-medium"
            key={id}
          >
            <time className="w-16 shrink-0 sm:w-19" dateTime={date}>
              {formatShortDate(date)}
            </time>

            <div className="flex min-w-0 grow flex-col gap-1">
              <span className="text-foreground truncate text-sm/4.25 font-semibold">
                {description}
              </span>
              {SPENDING_KINDS[kind].label}
            </div>

            <div className="flex shrink-0 flex-col gap-1 pl-3 text-right">
              <span className="text-foreground text-sm/4.25 font-semibold">
                {formatCurrency(amount)}
              </span>
              {dueDate ? (
                <span>Vence {formatShortDate(dueDate)}</span>
              ) : (
                <span className="text-success">Pago</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
