import { z } from "zod";

export interface WholeNumberOptions {
  max: number;
  min: number;
  required: string;
}

/** A number typed in a form field, which arrives as text. */
export function wholeNumberSchema({ max, min, required }: WholeNumberOptions) {
  const message = `Use um número inteiro de ${min} a ${max}.`;

  return z
    .string()
    .trim()
    .min(1, required)
    .pipe(
      z.coerce
        .number<string>(message)
        .int(message)
        .min(min, message)
        .max(max, message)
    );
}
