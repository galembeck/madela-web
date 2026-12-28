import { useCurrentUser } from "@madela/api/auth/hooks/use-current-user";
import type {
  Order,
  ProductDemand,
} from "@madela/api/orders/schemas/order-schemas";
import { ORDER_SITUATION_LABELS } from "@madela/shared/enums/order-situation";
import { hasPermission } from "@madela/shared/utils/has-permission";
import { Button } from "@madela/ui/components/button/button";
import { DataTable } from "@madela/ui/components/data-table/data-table";
import { HammerIcon } from "lucide-react";
import { useCallback, useState } from "react";
import { OrderActions } from "@/routes/_app/orders/-components/order-actions";
import { PrintLabelsButton } from "@/routes/_app/orders/-components/print-labels-button";
import { ToProduceDialog } from "@/routes/_app/orders/-components/to-produce-dialog";
import { ORDER_COLUMNS } from "@/routes/_app/orders/-constants/order-columns";
import { ORDER_SITUATION_ORDER } from "@/routes/_app/orders/-constants/order-situations";
import { useOrdersView } from "@/routes/_app/orders/-hooks/use-orders-view";
import { getOrderRowId } from "@/routes/_app/orders/-utils/get-order-row-id";
import { getOrdersSummary } from "@/utils/get-orders-summary";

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
            columnId: "situation",
            label: "Situação",
            options: ORDER_SITUATION_ORDER.map((value) => ({
              label: ORDER_SITUATION_LABELS[value],
              value,
            })),
          },
        ]}
        getRowId={getOrderRowId}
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
