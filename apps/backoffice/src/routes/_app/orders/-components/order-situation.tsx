import { formatShortDate } from "@madela/shared/utils/format";
import { cn } from "@madela/ui/lib/utils";
import { ORDER_STATUSES } from "@/routes/_app/orders/-constants/order-statuses";
import type { Order } from "@/routes/_app/orders/-types/order";

export interface OrderSituationProps {
  order: Order;
}

export function OrderSituation({ order }: OrderSituationProps) {
  const { batch, pieces, status } = order;
  const { className, label } = ORDER_STATUSES[status];

  return (
    <div className="flex flex-col gap-1 max-md:items-end">
      <span className={cn("font-semibold", className)}>{label}</span>

      {batch ? (
        <span className="text-muted-foreground text-[13px]/4">
          Lote {batch.code},{" "}
          {batch.isLate ? "atrasado" : formatShortDate(batch.dueDate)}
        </span>
      ) : null}

      {status === "missing-batch" ? (
        <span className="text-muted-foreground text-[13px]/4">
          {pieces} {pieces === 1 ? "peça vendida" : "peças vendidas"}
        </span>
      ) : null}
    </div>
  );
}
