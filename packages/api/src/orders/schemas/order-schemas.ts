import { OrderSituation } from "@madela/shared/enums/order-situation";
import { OrderStatus } from "@madela/shared/enums/order-status";
import { SalesChannel } from "@madela/shared/enums/sales-channel";
import { WoodSpecies } from "@madela/shared/enums/wood-species";
import { z } from "zod";

export const orderSchema = z.object({
  batch: z
    .object({
      code: z.string(),
      dueDate: z.iso.date(),
      isLate: z.boolean(),
    })
    .nullable(),
  channel: z.enum(SalesChannel),
  city: z.string(),
  closedAt: z.iso.datetime({ offset: true }).nullable(),
  code: z.string(),
  id: z.string(),
  items: z.array(
    z.object({
      photoUrl: z.string().nullable(),
      productId: z.string(),
      productName: z.string(),
      quantity: z.number(),
    })
  ),
  orderedOn: z.iso.date(),
  recipient: z.string(),
  shipBy: z.iso.date(),
  shippingService: z.string(),
  situation: z.enum(OrderSituation).nullable(),
  state: z.string(),
  status: z.enum(OrderStatus),
});

export type Order = z.output<typeof orderSchema>;

export const productDemandSchema = z.object({
  batchPieces: z.number().nullable(),
  minimumStock: z.number(),
  missing: z.number(),
  photoUrl: z.string().nullable(),
  productId: z.string(),
  productName: z.string(),
  sold: z.number(),
  stock: z.number(),
  woodArea: z.number().nullable(),
  woodSpecies: z.enum(WoodSpecies).nullable(),
});

export type ProductDemand = z.output<typeof productDemandSchema>;

export interface OrderInput {
  channel: SalesChannel;
  city: string;
  code: string;
  items: { productId: string; quantity: number }[];
  orderedOn: string;
  recipient: string;
  shipBy: string;
  shippingService: string;
  state: string;
}
