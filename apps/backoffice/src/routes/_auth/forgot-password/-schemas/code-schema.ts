import { z } from "zod";
import { CODE_LENGTH } from "@/routes/_auth/-constants/field-limits";

export const codeSchema = z.object({
  code: z
    .string()
    .trim()
    .length(CODE_LENGTH, "Digite os 6 caracteres do código."),
});
