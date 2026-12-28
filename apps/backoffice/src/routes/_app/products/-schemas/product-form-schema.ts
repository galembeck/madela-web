import { WoodSpecies } from "@madela/shared/enums/wood-species";
import { z } from "zod";
import {
  NAME_MAX_LENGTH,
  PHOTO_URL_MAX_LENGTH,
  STOCK_MAX,
  WOOD_AREA_MAX,
} from "@/routes/_app/products/-constants/field-limits";
import { wholeNumberSchema } from "@/schemas/whole-number-schema";

const stockSchema = wholeNumberSchema({
  max: STOCK_MAX,
  min: 0,
  required: "Digite a quantidade.",
});

export const productFormSchema = z
  .object({
    minimumStock: stockSchema,
    name: z
      .string()
      .trim()
      .min(1, "Digite o nome.")
      .max(NAME_MAX_LENGTH, `Use até ${NAME_MAX_LENGTH} caracteres.`),
    photoUrl: z
      .string()
      .trim()
      .max(PHOTO_URL_MAX_LENGTH, "Este endereço é longo demais.")
      .refine(
        (value) =>
          !value || (value.startsWith("https://") && URL.canParse(value)),
        "O endereço precisa começar com https://."
      )
      .transform((value) => value || null),
    stock: stockSchema,
    woodArea: z
      .string()
      .trim()
      .transform((value) => (value ? Number(value) : null))
      .refine(
        (value) => value === null || (value > 0 && value <= WOOD_AREA_MAX),
        `Use um número maior que 0 e até ${WOOD_AREA_MAX}.`
      ),
    woodSpecies: z
      .enum({ ...WoodSpecies, NONE: "" })
      .transform((value) => value || null),
  })
  .refine(({ woodArea, woodSpecies }) => !woodSpecies || woodArea !== null, {
    message: "Digite a área de madeira.",
    path: ["woodArea"],
  })
  .refine(({ woodArea, woodSpecies }) => woodArea === null || woodSpecies, {
    message: "Escolha a madeira.",
    path: ["woodSpecies"],
  });
