import type { ORDER_STATUSES } from "@/routes/_app/orders/-constants/order-statuses";
import type { SALES_CHANNELS } from "@/routes/_app/orders/-constants/sales-channels";

export type SalesChannel = keyof typeof SALES_CHANNELS;
export type OrderStatus = keyof typeof ORDER_STATUSES;

export interface OrderBatch {
  code: string;
  dueDate: string;
  isLate: boolean;
}

export interface OrderShipping {
  city: string;
  recipient: string;
  sendBy: string;
  service: string;
}

export interface Order {
  batch: OrderBatch | null;
  channel: SalesChannel;
  code: string;
  date: string;
  photo: string;
  pieces: number;
  product: string;
  shipping: OrderShipping;
  status: OrderStatus;
}

export interface ProductDemand {
  batchPieces: number | null;
  inStock: number;
  minimum: number;
  photo: string;
  product: string;
  sold: number;
  wood: { area: number; species: string };
}
