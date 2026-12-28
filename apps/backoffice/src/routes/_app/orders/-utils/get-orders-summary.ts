import type { Order } from "@/routes/_app/orders/-types/order";
import { countReadyOrders } from "@/routes/_app/orders/-utils/count-ready-orders";

export function getOrdersSummary(orders: Order[]) {
  const ready = countReadyOrders(orders);
  const waiting = orders.length - ready;
  const parts: string[] = [];

  if (ready > 0) {
    parts.push(`${ready} ${ready === 1 ? "pronto" : "prontos"} para enviar`);
  }

  if (waiting > 0) {
    parts.push(`${waiting} ${waiting === 1 ? "espera" : "esperam"} produção`);
  }

  return parts.join(", ") || "Nenhum pedido aberto";
}
