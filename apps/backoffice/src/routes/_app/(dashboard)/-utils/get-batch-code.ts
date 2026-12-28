import type { ProductionBatch } from "@/routes/_app/(dashboard)/-types/dashboard";

export function getBatchCode(batch: ProductionBatch) {
  return batch.code;
}
