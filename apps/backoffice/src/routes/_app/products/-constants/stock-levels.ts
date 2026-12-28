export const STOCK_LEVELS = {
  low: "Abaixo do mínimo",
  ok: "Estoque em dia",
} as const;

export type StockLevel = keyof typeof STOCK_LEVELS;
