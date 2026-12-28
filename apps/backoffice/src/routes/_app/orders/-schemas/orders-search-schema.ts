import { z } from "zod";
import { ORDER_STATUS_ORDER } from "@/routes/_app/orders/-constants/order-statuses";
import { SALES_CHANNEL_ORDER } from "@/routes/_app/orders/-constants/sales-channels";

export const ordersSearchSchema = z.object({
  channel: z.enum(SALES_CHANNEL_ORDER).optional().catch(undefined),
  page: z.coerce.number().int().min(1).optional().catch(undefined),
  search: z.coerce.string().optional().catch(undefined),
  status: z.enum(ORDER_STATUS_ORDER).optional().catch(undefined),
});

export type OrdersSearch = z.infer<typeof ordersSearchSchema>;
