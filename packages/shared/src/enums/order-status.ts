export const OrderStatus = {
  CANCELED: "CANCELED",
  OPEN: "OPEN",
  SHIPPED: "SHIPPED",
} as const;

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  [OrderStatus.OPEN]: "Aberto",
  [OrderStatus.SHIPPED]: "Enviado",
  [OrderStatus.CANCELED]: "Cancelado",
};
