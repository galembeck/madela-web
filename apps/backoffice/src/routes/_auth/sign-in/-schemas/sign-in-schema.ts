import { z } from "zod";
import { emailSchema } from "@/routes/_auth/-schemas/email-schema";

const PASSWORD_MAX_LENGTH = 256;

export const signInSchema = z.object({
  email: emailSchema,
  password: z
    .string()
    .min(1, "Digite sua senha.")
    .max(PASSWORD_MAX_LENGTH, "A senha passa de 256 caracteres."),
  remember: z.boolean(),
});

export type SignInValues = z.output<typeof signInSchema>;
