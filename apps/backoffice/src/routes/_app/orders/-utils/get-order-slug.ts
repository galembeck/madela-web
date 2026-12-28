import type { Order } from "@/routes/_app/orders/-types/order";

export function getOrderSlug({ code }: Pick<Order, "code">) {
  return code.replace(" ", "-");
}
