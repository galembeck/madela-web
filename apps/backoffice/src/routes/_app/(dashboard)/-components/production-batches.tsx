import { DataTable } from "@madela/ui/components/data-table/data-table";
import { SectionLink } from "@/routes/_app/(dashboard)/-components/section-link";
import { BATCH_COLUMNS } from "@/routes/_app/(dashboard)/-constants/batch-columns";
import type { ProductionBatch } from "@/routes/_app/(dashboard)/-types/dashboard";
import { getBatchCode } from "@/routes/_app/(dashboard)/-utils/get-batch-code";

export interface ProductionBatchesProps {
  batches: ProductionBatch[];
}

export function ProductionBatches({ batches }: ProductionBatchesProps) {
  return (
    <DataTable
      columns={BATCH_COLUMNS}
      data={batches}
      emptyMessage="Nenhum lote em produção."
      getRowId={getBatchCode}
      title="Em produção"
      toolbar={<SectionLink to="/production">Ver todos os lotes</SectionLink>}
    />
  );
}
