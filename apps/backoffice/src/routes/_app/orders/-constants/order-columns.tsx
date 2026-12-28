import type { Order } from "@madela/api/orders/schemas/order-schemas";
import { SALES_CHANNEL_LABELS } from "@madela/shared/enums/sales-channel";
import type { DataTableFeatures } from "@madela/ui/constants/data-table-features";
import { createColumnHelper } from "@tanstack/react-table";
import { OrderProduct } from "@/routes/_app/orders/-components/order-product";
import { OrderSituation } from "@/routes/_app/orders/-components/order-situation";
import { countPieces } from "@/routes/_app/orders/-utils/count-pieces";
import { getOrderSearchText } from "@/routes/_app/orders/-utils/get-order-search-text";

const column = createColumnHelper<DataTableFeatures, Order>();

export const ORDER_COLUMNS = column.columns([
  column.accessor(getOrderSearchText, {
    cell: ({ row }) => <OrderProduct order={row.original} />,
    header: "Produto",
    id: "product",
    meta: { className: "md:whitespace-nowrap" },
  }),
  column.accessor(countPieces, {
    enableGlobalFilter: false,
    header: "Peças",
    id: "pieces",
    meta: { align: "right", className: "md:w-18" },
  }),
  column.accessor((order) => SALES_CHANNEL_LABELS[order.channel], {
    enableGlobalFilter: false,
    header: "Canal",
    id: "channel",
    meta: { className: "md:w-34 md:pl-6 md:whitespace-nowrap xl:w-46" },
  }),
  column.accessor("situation", {
    cell: ({ row }) => <OrderSituation order={row.original} />,
    enableGlobalFilter: false,
    header: "Situação",
    meta: { className: "md:w-40 md:whitespace-nowrap xl:w-64" },
  }),
]);
