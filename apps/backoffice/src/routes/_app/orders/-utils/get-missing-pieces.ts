import type { ProductDemand } from "@/routes/_app/orders/-types/order";

export function getMissingPieces({ inStock, minimum, sold }: ProductDemand) {
  return Math.max(sold + minimum - inStock, 0);
}
