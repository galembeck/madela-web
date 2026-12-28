export const ORDER_STATUSES = {
  "in-production": { className: "text-primary", label: "Em produção" },
  "missing-batch": { className: "text-destructive", label: "Falta criar lote" },
  ready: { className: "text-success", label: "Sai do estoque" },
} as const;

export const ORDER_STATUS_ORDER = [
  "ready",
  "in-production",
  "missing-batch",
] as const;
