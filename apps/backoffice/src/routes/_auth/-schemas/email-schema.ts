import { z } from "zod";
import { EMAIL_MAX_LENGTH } from "@/routes/_auth/-constants/field-limits";

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Digite seu e-mail.")
  .max(EMAIL_MAX_LENGTH, "O e-mail passa de 254 caracteres.")
  .pipe(z.email("Digite um e-mail válido."));
