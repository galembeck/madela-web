import { formatShortDate } from "@madela/shared/utils/format";
import type { ProductionBatch } from "@/routes/_app/(dashboard)/-types/dashboard";

export interface BatchDueDateProps {
  batch: ProductionBatch;
}

export function BatchDueDate({ batch }: BatchDueDateProps) {
  const { daysLate, dueDate } = batch;

  if (daysLate <= 0) {
    return formatShortDate(dueDate);
  }

  return (
    <div className="text-destructive text-right">
      <span className="block font-semibold">{formatShortDate(dueDate)}</span>
      <span className="mt-1 block text-[13px]/4">
        {daysLate} {daysLate === 1 ? "dia" : "dias"} de atraso
      </span>
    </div>
  );
}
