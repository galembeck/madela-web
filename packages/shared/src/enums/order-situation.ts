export const OrderSituation = {
  IN_PRODUCTION: "IN_PRODUCTION",
  MISSING_BATCH: "MISSING_BATCH",
  READY: "READY",
} as const;

export type OrderSituation =
  (typeof OrderSituation)[keyof typeof OrderSituation];

export const ORDER_SITUATION_LABELS: Record<OrderSituation, string> = {
  [OrderSituation.READY]: "Sai do estoque",
  [OrderSituation.IN_PRODUCTION]: "Em produção",
  [OrderSituation.MISSING_BATCH]: "Falta criar lote",
};
