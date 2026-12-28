import { Link } from "@tanstack/react-router";
import { ProductCell } from "@/components/product-cell";
import type { ProductionBatch } from "@/routes/_app/(dashboard)/-types/dashboard";

export interface BatchProductProps {
  batch: ProductionBatch;
}

export function BatchProduct({ batch }: BatchProductProps) {
  return (
    <ProductCell detail={`Lote ${batch.code}`} photo={batch.photo}>
      <Link
        className="focus-visible:outline-ring rounded-md font-semibold hover:underline focus-visible:outline-2"
        params={{ batchId: batch.code }}
        to="/production/$batchId"
      >
        {batch.product}
      </Link>
    </ProductCell>
  );
}
