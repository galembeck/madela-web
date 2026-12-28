export const SalesChannel = {
  MERCADO_LIVRE: "MERCADO_LIVRE",
  NUVEMSHOP: "NUVEMSHOP",
  SHEIN: "SHEIN",
  SHOPEE: "SHOPEE",
} as const;

export type SalesChannel = (typeof SalesChannel)[keyof typeof SalesChannel];

export const SALES_CHANNEL_LABELS: Record<SalesChannel, string> = {
  [SalesChannel.NUVEMSHOP]: "Nuvemshop",
  [SalesChannel.MERCADO_LIVRE]: "Mercado Livre",
  [SalesChannel.SHOPEE]: "Shopee",
  [SalesChannel.SHEIN]: "Shein",
};
