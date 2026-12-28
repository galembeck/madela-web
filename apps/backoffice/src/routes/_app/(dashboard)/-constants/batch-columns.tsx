import type { DataTableFeatures } from "@madela/ui/constants/data-table-features";
import { createColumnHelper } from "@tanstack/react-table";
import { BatchDueDate } from "@/routes/_app/(dashboard)/-components/batch-due-date";
import { BatchProduct } from "@/routes/_app/(dashboard)/-components/batch-product";
import { StageProgress } from "@/routes/_app/(dashboard)/-components/stage-progress";
import type { ProductionBatch } from "@/routes/_app/(dashboard)/-types/dashboard";

const column = createColumnHelper<DataTableFeatures, ProductionBatch>();

export const BATCH_COLUMNS = column.columns([
  column.accessor((batch) => `${batch.product} Lote ${batch.code}`, {
    cell: ({ row }) => <BatchProduct batch={row.original} />,
    header: "Produto",
    id: "product",
  }),
  column.accessor("pieces", {
    header: "Peças",
    meta: { align: "right", className: "md:w-18" },
  }),
  column.accessor("stage", {
    cell: ({ getValue }) => <StageProgress stage={getValue()} />,
    header: "Etapa",
    meta: { className: "md:w-44 md:pl-7" },
  }),
  column.accessor("dueDate", {
    cell: ({ row }) => <BatchDueDate batch={row.original} />,
    header: "Entrega",
    meta: { align: "right", className: "md:w-31 md:whitespace-nowrap" },
  }),
]);
