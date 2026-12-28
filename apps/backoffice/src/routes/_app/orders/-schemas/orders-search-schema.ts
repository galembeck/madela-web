import { OrderSituation } from "@madela/shared/enums/order-situation";
import { SalesChannel } from "@madela/shared/enums/sales-channel";
import { z } from "zod";

export const ordersSearchSchema = z.object({
  channel: z.enum(SalesChannel).optional().catch(undefined),
  page: z.coerce.number().int().min(1).optional().catch(undefined),
  search: z.coerce.string().optional().catch(undefined),
  situation: z.enum(OrderSituation).optional().catch(undefined),
});

export type OrdersSearch = z.infer<typeof ordersSearchSchema>;
