import { ApiError } from "@madela/api/client/api-error";
import { useShipOrder } from "@madela/api/orders/hooks/use-ship-order";
import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { HTTP_STATUS } from "@madela/shared/constants/http-status";
import { Button } from "@madela/ui/components/button/button";
import { TruckIcon } from "lucide-react";
import { useCallback } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { countPieces } from "@/routes/_app/orders/-utils/count-pieces";

const getErrorMessage = (error: Error) =>
  error instanceof ApiError &&
  error.status === HTTP_STATUS.UNPROCESSABLE_CONTENT
    ? "O estoque não cobre mais este pedido, ou ele já foi enviado ou cancelado."
    : "Não foi possível marcar o envio. Tente de novo em instantes.";

export interface ShipOrderButtonProps {
  order: Order;
}

export function ShipOrderButton({ order }: ShipOrderButtonProps) {
  const { code, id } = order;
  const { error, isPending, mutateAsync, reset } = useShipOrder();
  const pieces = countPieces(order);

  const ship = useCallback(async () => {
    await mutateAsync(id);
    toast.success(`Pedido ${code} enviado`);
  }, [code, id, mutateAsync]);

  return (
    <ConfirmDialog
      confirmLabel="Marcar como enviado"
      description={`${pieces} ${pieces === 1 ? "peça sai" : "peças saem"} do estoque, e o pedido deixa a lista de abertos. Não dá para desfazer.`}
      error={error ? getErrorMessage(error) : undefined}
      isPending={isPending}
      onConfirm={ship}
      onOpen={reset}
      pendingLabel="Salvando..."
      title={`O pedido ${code} foi enviado?`}
      trigger={
        <Button>
          <TruckIcon aria-hidden="true" className="size-4.5" />
          Marcar como enviado
        </Button>
      }
    />
  );
}
