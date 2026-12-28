import { Button, type ButtonSize } from "@madela/ui/components/button/button";
import { PrinterIcon } from "lucide-react";
import type { Order } from "@/routes/_app/orders/-types/order";
import { countReadyOrders } from "@/routes/_app/orders/-utils/count-ready-orders";
import { showUnavailableToast } from "@/routes/_app/orders/-utils/show-unavailable-toast";

export interface PrintLabelsButtonProps {
  orders: Order[];
  size?: ButtonSize;
}

export function PrintLabelsButton({ orders, size }: PrintLabelsButtonProps) {
  const labels = countReadyOrders(orders);

  return (
    <Button disabled={labels === 0} onClick={showUnavailableToast} size={size}>
      <PrinterIcon aria-hidden="true" className="size-4.5" />
      {labels === 0
        ? "Nenhuma etiqueta para imprimir"
        : `Imprimir ${labels} ${labels === 1 ? "etiqueta" : "etiquetas"}`}
    </Button>
  );
}
