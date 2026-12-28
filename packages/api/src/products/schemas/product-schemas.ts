import { WoodSpecies } from "@madela/shared/enums/wood-species";
import { z } from "zod";

export const productSchema = z.object({
  id: z.string(),
  minimumStock: z.number(),
  name: z.string(),
  photoUrl: z.string().nullable(),
  stock: z.number(),
  version: z.number(),
  woodArea: z.number().nullable(),
  woodSpecies: z.enum(WoodSpecies).nullable(),
});

export type Product = z.output<typeof productSchema>;

export type ProductInput = Omit<Product, "id" | "version">;
