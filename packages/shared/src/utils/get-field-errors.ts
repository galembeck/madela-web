import type { ZodError } from "zod";

export type FieldErrors = Partial<Record<string, string>>;

/** The first message of each field, by the field's name in the form. */
export function getFieldErrors(error: ZodError): FieldErrors {
  const errors: FieldErrors = {};

  for (const issue of error.issues) {
    const field = issue.path.join(".");

    if (field) {
      errors[field] ??= issue.message;
    }
  }

  return errors;
}
