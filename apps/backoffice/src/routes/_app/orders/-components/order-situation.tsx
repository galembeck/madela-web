import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { ORDER_SITUATION_LABELS } from "@madela/shared/enums/order-situation";
import { ORDER_STATUS_LABELS } from "@madela/shared/enums/order-status";
import { formatShortDate } from "@madela/shared/utils/format";
import { getLocalDate } from "@madela/shared/utils/get-local-date";
import { cn } from "@madela/ui/lib/utils";
import { ORDER_SITUATION_STYLES } from "@/routes/_app/orders/-constants/order-situations";
import { countPieces } from "@/routes/_app/orders/-utils/count-pieces";

export interface OrderSituationProps {
  order: Order;
}

export function OrderSituation({ order }: OrderSituationProps) {
  const { batch, closedAt, situation, status } = order;
  const pieces = countPieces(order);

  return (
    <div className="flex flex-col gap-1 max-md:items-end">
      <span
        className={cn(
          "font-semibold",
          situation && ORDER_SITUATION_STYLES[situation]
        )}
      >
        {situation
          ? ORDER_SITUATION_LABELS[situation]
          : ORDER_STATUS_LABELS[status]}
      </span>

      {closedAt ? (
        <span className="text-muted-foreground text-[13px]/4">
          {formatShortDate(getLocalDate(closedAt))}
        </span>
      ) : null}

      {batch ? (
        <span className="text-muted-foreground text-[13px]/4">
          Lote {batch.code},{" "}
          {batch.isLate ? "atrasado" : formatShortDate(batch.dueDate)}
        </span>
      ) : null}

      {situation === "MISSING_BATCH" ? (
        <span className="text-muted-foreground text-[13px]/4">
          {pieces} {pieces === 1 ? "peça vendida" : "peças vendidas"}
        </span>
      ) : null}
    </div>
  );
}
