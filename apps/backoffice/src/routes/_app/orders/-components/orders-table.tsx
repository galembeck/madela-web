import { useCurrentUser } from "@madela/api/auth/hooks/use-current-user";
import { hasPermission } from "@madela/shared/utils/has-permission";
import { Button } from "@madela/ui/components/button/button";
import { DataTable } from "@madela/ui/components/data-table/data-table";
import { HammerIcon } from "lucide-react";
import { useCallback, useState } from "react";
import { OrderActions } from "@/routes/_app/orders/-components/order-actions";
import { PrintLabelsButton } from "@/routes/_app/orders/-components/print-labels-button";
import { ToProduceDialog } from "@/routes/_app/orders/-components/to-produce-dialog";
import { ORDER_COLUMNS } from "@/routes/_app/orders/-constants/order-columns";
import {
  ORDER_STATUS_ORDER,
  ORDER_STATUSES,
} from "@/routes/_app/orders/-constants/order-statuses";
import { useOrdersView } from "@/routes/_app/orders/-hooks/use-orders-view";
import type { Order, ProductDemand } from "@/routes/_app/orders/-types/order";
import { getOrderCode } from "@/routes/_app/orders/-utils/get-order-code";
import { getOrdersSummary } from "@/routes/_app/orders/-utils/get-orders-summary";

export interface OrdersTableProps {
  demands: ProductDemand[];
  orders: Order[];
}

export function OrdersTable({ demands, orders }: OrdersTableProps) {
  const { changeView, view } = useOrdersView();
  const { data: user } = useCurrentUser();
  const [isToProduceOpen, setIsToProduceOpen] = useState(false);
  const canPrint = hasPermission(user?.permissions ?? [], "ORDERS_EDIT");

  const openToProduce = useCallback(() => {
    setIsToProduceOpen(true);
  }, []);

  const renderActions = useCallback(
    (order: Order) => (
      <OrderActions onCreateBatch={openToProduce} order={order} />
    ),
    [openToProduce]
  );

  const renderSelection = useCallback(
    (selected: Order[]) => <PrintLabelsButton orders={selected} size="sm" />,
    []
  );

  return (
    <>
      <DataTable
        columns={ORDER_COLUMNS}
        data={orders}
        emptyMessage="Nenhum pedido aberto neste canal."
        filters={[
          {
            columnId: "status",
            label: "Situação",
            options: ORDER_STATUS_ORDER.map((value) => ({
              label: ORDER_STATUSES[value].label,
              value,
            })),
          },
        ]}
        getRowId={getOrderCode}
        onViewChange={changeView}
        pageSize={10}
        renderActions={renderActions}
        renderSelection={canPrint ? renderSelection : undefined}
        searchLabel="Buscar produto ou pedido"
        title={getOrdersSummary(orders)}
        toolbar={
          <Button
            className="h-10 px-4"
            onClick={openToProduce}
            size="sm"
            variant="outline"
          >
            <HammerIcon aria-hidden="true" className="size-4.5" />
            Para produzir
          </Button>
        }
        view={view}
      />

      <ToProduceDialog
        demands={demands}
        onOpenChange={setIsToProduceOpen}
        open={isToProduceOpen}
      />
    </>
  );
}
