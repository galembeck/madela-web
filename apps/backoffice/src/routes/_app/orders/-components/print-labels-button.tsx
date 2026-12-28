import type { Order } from "@madela/api/orders/schemas/order-schemas";
import {
  Button,
  type ButtonSize,
  type ButtonVariant,
} from "@madela/ui/components/button/button";
import { PrinterIcon } from "lucide-react";
import { showUnavailableToast } from "@/routes/_app/orders/-utils/show-unavailable-toast";
import { countReadyOrders } from "@/utils/count-ready-orders";

export interface PrintLabelsButtonProps {
  orders: Order[];
  size?: ButtonSize;
  variant?: ButtonVariant;
}

export function PrintLabelsButton({
  orders,
  size,
  variant,
}: PrintLabelsButtonProps) {
  const labels = countReadyOrders(orders);

  return (
    <Button
      disabled={labels === 0}
      onClick={showUnavailableToast}
      size={size}
      variant={variant}
    >
      <PrinterIcon aria-hidden="true" className="size-4.5" />
      {labels === 0
        ? "Nenhuma etiqueta para imprimir"
        : `Imprimir ${labels} ${labels === 1 ? "etiqueta" : "etiquetas"}`}
    </Button>
  );
}
