import { ApiError } from "@madela/api/client/api-error";
import { useCancelOrder } from "@madela/api/orders/hooks/use-cancel-order";
import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { HTTP_STATUS } from "@madela/shared/constants/http-status";
import { Button } from "@madela/ui/components/button/button";
import { useCallback } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/confirm-dialog";

const getErrorMessage = (error: Error) =>
  error instanceof ApiError &&
  error.status === HTTP_STATUS.UNPROCESSABLE_CONTENT
    ? "Este pedido já foi enviado ou cancelado."
    : "Não foi possível cancelar o pedido. Tente de novo em instantes.";

export interface CancelOrderButtonProps {
  order: Order;
}

export function CancelOrderButton({ order }: CancelOrderButtonProps) {
  const { code, id } = order;
  const { error, isPending, mutateAsync, reset } = useCancelOrder();

  const cancel = useCallback(async () => {
    await mutateAsync(id);
    toast.success(`Pedido ${code} cancelado`);
  }, [code, id, mutateAsync]);

  return (
    <ConfirmDialog
      confirmLabel="Cancelar pedido"
      description="O estoque não muda, e o pedido deixa a lista de abertos. Não dá para desfazer."
      error={error ? getErrorMessage(error) : undefined}
      isPending={isPending}
      onConfirm={cancel}
      onOpen={reset}
      pendingLabel="Cancelando..."
      title={`Cancelar o pedido ${code}?`}
      trigger={
        <Button className="text-destructive" variant="ghost">
          Cancelar pedido
        </Button>
      }
    />
  );
}
