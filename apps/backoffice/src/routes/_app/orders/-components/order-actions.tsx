import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { DataTableAction } from "@madela/ui/components/data-table/data-table-action";
import { EyeIcon, HammerIcon, PlusIcon, PrinterIcon } from "lucide-react";
import { ActionLink } from "@/components/action-link";
import { PermissionGate } from "@/components/permission-gate";
import { showUnavailableToast } from "@/routes/_app/orders/-utils/show-unavailable-toast";

export interface OrderActionsProps {
  onCreateBatch: () => void;
  order: Order;
}

export function OrderActions({ onCreateBatch, order }: OrderActionsProps) {
  const { batch, code, id, situation } = order;

  return (
    <>
      <ActionLink
        className="text-muted-foreground"
        label={`Ver pedido ${code}`}
        params={{ orderId: id }}
        search={true}
        to="/orders/$orderId"
      >
        <EyeIcon aria-hidden="true" />
      </ActionLink>

      {situation === "READY" ? (
        <PermissionGate permission="ORDERS_EDIT">
          <DataTableAction
            label={`Imprimir etiqueta do pedido ${code}`}
            onClick={showUnavailableToast}
          >
            <PrinterIcon aria-hidden="true" />
          </DataTableAction>
        </PermissionGate>
      ) : null}

      {batch ? (
        <PermissionGate permission="PRODUCTION_VIEW">
          <ActionLink
            label={`Ver lote ${batch.code}`}
            params={{ batchId: batch.code }}
            to="/production/$batchId"
          >
            <HammerIcon aria-hidden="true" />
          </ActionLink>
        </PermissionGate>
      ) : null}

      {situation === "MISSING_BATCH" ? (
        <PermissionGate permission="PRODUCTION_EDIT">
          <DataTableAction
            className="text-destructive"
            label={`Criar lote para o pedido ${code}`}
            onClick={onCreateBatch}
          >
            <PlusIcon aria-hidden="true" />
          </DataTableAction>
        </PermissionGate>
      ) : null}
    </>
  );
}
