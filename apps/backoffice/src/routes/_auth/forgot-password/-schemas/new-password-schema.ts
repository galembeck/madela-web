import { z } from "zod";

const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_LENGTH = 256;
const HAS_NUMBER = /[0-9]/u;

export const newPasswordSchema = z
  .object({
    confirmation: z.string().min(1, "Repita a senha nova."),
    password: z
      .string()
      .min(PASSWORD_MIN_LENGTH, "Use pelo menos 8 caracteres.")
      .max(PASSWORD_MAX_LENGTH, "A senha passa de 256 caracteres.")
      .regex(HAS_NUMBER, "Inclua pelo menos um número."),
  })
  .refine(({ confirmation, password }) => confirmation === password, {
    message: "As senhas não são iguais.",
    path: ["confirmation"],
  });
