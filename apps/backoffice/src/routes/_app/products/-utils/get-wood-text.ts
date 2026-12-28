import type { Product } from "@madela/api/products/schemas/product-schemas";
import { WOOD_SPECIES_LABELS } from "@madela/shared/enums/wood-species";
import { formatNumber } from "@madela/shared/utils/format";

export function getWoodText({ woodArea, woodSpecies }: Product) {
  return woodSpecies && woodArea !== null
    ? `${WOOD_SPECIES_LABELS[woodSpecies]}, ${formatNumber(woodArea, 3)} m²`
    : "Sem madeira";
}
