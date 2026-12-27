import { z } from "zod";

const EMAIL_MAX_LENGTH = 254;

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Digite seu e-mail.")
  .max(EMAIL_MAX_LENGTH, "O e-mail passa de 254 caracteres.")
  .pipe(z.email("Digite um e-mail válido."));
