import { z } from "zod";

export const CODE_LENGTH = 6;

export const codeSchema = z.object({
  code: z
    .string()
    .trim()
    .length(CODE_LENGTH, "Digite os 6 caracteres do código."),
});
