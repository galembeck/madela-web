import {
  type FieldErrors,
  getFieldErrors,
} from "@madela/shared/utils/get-field-errors";
import { isFormField } from "@madela/shared/utils/is-form-field";
import { readFormValues } from "@madela/shared/utils/read-form-values";
import { type FormEvent, useCallback, useState } from "react";
import type { z } from "zod";

const focusFirstError = (form: HTMLFormElement, errors: FieldErrors) => {
  for (const element of form.elements) {
    if (isFormField(element) && errors[element.name]) {
      element.focus();
      return;
    }
  }
};

export function useSchemaForm<TSchema extends z.ZodObject>(schema: TSchema) {
  const [errors, setErrors] = useState<FieldErrors>({});

  const showErrors = useCallback(
    (form: HTMLFormElement, nextErrors: FieldErrors) => {
      setErrors(nextErrors);
      focusFirstError(form, nextErrors);
    },
    []
  );

  const validate = useCallback(
    (form: HTMLFormElement): z.output<TSchema> | null => {
      const result = schema.safeParse(readFormValues(form));

      if (result.success) {
        setErrors({});
        return result.data;
      }

      showErrors(form, getFieldErrors(result.error));
      return null;
    },
    [schema, showErrors]
  );

  const validateFields = useCallback(
    (form: HTMLFormElement, fields: readonly (keyof z.input<TSchema>)[]) => {
      const result = schema.safeParse(readFormValues(form));
      const allErrors = result.success ? {} : getFieldErrors(result.error);
      const scopedErrors: FieldErrors = {};

      for (const field of fields) {
        const message = allErrors[String(field)];

        if (message) {
          scopedErrors[String(field)] = message;
        }
      }

      showErrors(form, scopedErrors);
      return Object.keys(scopedErrors).length === 0;
    },
    [schema, showErrors]
  );

  const clearFieldError = useCallback((event: FormEvent<HTMLFormElement>) => {
    const { target } = event;

    if (!isFormField(target)) {
      return;
    }

    setErrors((current) => {
      if (current[target.name] === undefined) {
        return current;
      }

      const { [target.name]: _cleared, ...rest } = current;
      return rest;
    });
  }, []);

  const setFieldError = useCallback(
    (form: HTMLFormElement, field: string, message: string) => {
      showErrors(form, { [field]: message });
    },
    [showErrors]
  );

  return { clearFieldError, errors, setFieldError, validate, validateFields };
}
