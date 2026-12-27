import { z } from "zod";
import {
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from "@/routes/_auth/-constants/field-limits";
import { HAS_NUMBER_PATTERN } from "@/routes/_auth/-constants/patterns";

export const newPasswordSchema = z
  .object({
    confirmation: z.string().min(1, "Repita a senha nova."),
    password: z
      .string()
      .min(PASSWORD_MIN_LENGTH, "Use pelo menos 8 caracteres.")
      .max(PASSWORD_MAX_LENGTH, "A senha passa de 256 caracteres.")
      .regex(HAS_NUMBER_PATTERN, "Inclua pelo menos um número."),
  })
  .refine(({ confirmation, password }) => confirmation === password, {
    message: "As senhas não são iguais.",
    path: ["confirmation"],
  });
