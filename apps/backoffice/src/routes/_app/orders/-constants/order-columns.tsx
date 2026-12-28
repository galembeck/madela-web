import type { DataTableFeatures } from "@madela/ui/constants/data-table-features";
import { createColumnHelper } from "@tanstack/react-table";
import { OrderProduct } from "@/routes/_app/orders/-components/order-product";
import { OrderSituation } from "@/routes/_app/orders/-components/order-situation";
import { SALES_CHANNELS } from "@/routes/_app/orders/-constants/sales-channels";
import type { Order } from "@/routes/_app/orders/-types/order";

const column = createColumnHelper<DataTableFeatures, Order>();

export const ORDER_COLUMNS = column.columns([
  column.accessor((order) => `${order.product} ${order.code}`, {
    cell: ({ row }) => <OrderProduct order={row.original} />,
    header: "Produto",
    id: "product",
    meta: { className: "md:whitespace-nowrap" },
  }),
  column.accessor("pieces", {
    enableGlobalFilter: false,
    header: "Peças",
    meta: { align: "right", className: "md:w-18" },
  }),
  column.accessor((order) => SALES_CHANNELS[order.channel], {
    enableGlobalFilter: false,
    header: "Canal",
    id: "channel",
    meta: { className: "md:w-34 md:pl-6 md:whitespace-nowrap xl:w-46" },
  }),
  column.accessor("status", {
    cell: ({ row }) => <OrderSituation order={row.original} />,
    enableGlobalFilter: false,
    header: "Situação",
    meta: { className: "md:w-40 md:whitespace-nowrap xl:w-64" },
  }),
]);
