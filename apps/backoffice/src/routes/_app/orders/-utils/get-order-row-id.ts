import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { SALES_CHANNEL_LABELS } from "@madela/shared/enums/sales-channel";

/** Unique, and also read aloud in the row's checkbox. */
export function getOrderRowId({ channel, code }: Order) {
  return `${SALES_CHANNEL_LABELS[channel]} ${code}`;
}
