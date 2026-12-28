export const ORDER_SITUATION_STYLES = {
  IN_PRODUCTION: "text-primary",
  MISSING_BATCH: "text-destructive",
  READY: "text-success",
} as const;

export const ORDER_SITUATION_ORDER = [
  "READY",
  "IN_PRODUCTION",
  "MISSING_BATCH",
] as const;
