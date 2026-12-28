export const WoodSpecies = {
  PINE: "PINE",
  TEAK: "TEAK",
} as const;

export type WoodSpecies = (typeof WoodSpecies)[keyof typeof WoodSpecies];

export const WOOD_SPECIES_LABELS: Record<WoodSpecies, string> = {
  [WoodSpecies.TEAK]: "Teca",
  [WoodSpecies.PINE]: "Pinus",
};
