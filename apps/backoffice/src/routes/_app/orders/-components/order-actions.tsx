import { DataTableAction } from "@madela/ui/components/data-table/data-table-action";
import { EyeIcon, HammerIcon, PlusIcon, PrinterIcon } from "lucide-react";
import { PermissionGate } from "@/components/permission-gate";
import { ActionLink } from "@/routes/_app/orders/-components/action-link";
import type { Order } from "@/routes/_app/orders/-types/order";
import { getOrderSlug } from "@/routes/_app/orders/-utils/get-order-slug";
import { showUnavailableToast } from "@/routes/_app/orders/-utils/show-unavailable-toast";

export interface OrderActionsProps {
  onCreateBatch: () => void;
  order: Order;
}

export function OrderActions({ onCreateBatch, order }: OrderActionsProps) {
  const { batch, code, status } = order;

  return (
    <>
      <ActionLink
        className="text-muted-foreground"
        label={`Ver pedido ${code}`}
        params={{ orderCode: getOrderSlug(order) }}
        search={true}
        to="/orders/$orderCode"
      >
        <EyeIcon aria-hidden="true" />
      </ActionLink>

      {status === "ready" ? (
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

      {status === "missing-batch" ? (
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
