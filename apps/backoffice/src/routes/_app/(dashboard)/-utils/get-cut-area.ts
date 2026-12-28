import type { CutSpecies } from "@/routes/_app/(dashboard)/-types/dashboard";

export function getCutArea({ leftover, loss, rows }: CutSpecies) {
  const pieces = rows.flat().reduce((sum, { area }) => sum + area, 0);
  return pieces + leftover + loss;
}
