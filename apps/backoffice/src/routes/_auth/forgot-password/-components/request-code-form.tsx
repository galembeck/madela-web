import { useRequestPasswordCode } from "@madela/api/auth/hooks/use-request-password-code";
import { useSchemaForm } from "@madela/shared/hooks/use-schema-form";
import { FormAlert } from "@madela/ui/components/form-alert/form-alert";
import { SubmitButton } from "@madela/ui/components/submit-button/submit-button";
import { TextField } from "@madela/ui/components/text-field/text-field";
import { type FormEvent, useCallback } from "react";
import { getAuthErrorMessage } from "@/routes/_auth/-utils/get-auth-error-message";
import { requestCodeSchema } from "@/routes/_auth/forgot-password/-schemas/request-code-schema";

export interface RequestCodeFormProps {
  defaultEmail: string;
  onSent: (email: string) => void;
}

export function RequestCodeForm({
  defaultEmail,
  onSent,
}: RequestCodeFormProps) {
  const { clearFieldError, errors, validate } =
    useSchemaForm(requestCodeSchema);
  const { error, isPending, mutate } = useRequestPasswordCode();

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const values = validate(event.currentTarget);

      if (values && !isPending) {
        mutate(values.email, { onSuccess: () => onSent(values.email) });
      }
    },
    [isPending, mutate, onSent, validate]
  );

  return (
    <form
      className="flex flex-col gap-6"
      noValidate
      onInput={clearFieldError}
      onSubmit={handleSubmit}
    >
      <TextField
        autoCapitalize="none"
        autoComplete="username"
        defaultValue={defaultEmail}
        error={errors.email}
        hint="O código vale por 10 minutos."
        label="E-mail"
        name="email"
        placeholder="voce@madelapet.com.br"
        spellCheck={false}
        type="email"
      />

      {error ? (
        <FormAlert>
          {getAuthErrorMessage(
            error,
            "Não foi possível enviar o código. Tente de novo em instantes."
          )}
        </FormAlert>
      ) : null}

      <SubmitButton isPending={isPending} pendingLabel="Enviando...">
        Enviar código
      </SubmitButton>
    </form>
  );
}
