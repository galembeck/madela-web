import { useResetPassword } from "@madela/api/auth/hooks/use-reset-password";
import { useSchemaForm } from "@madela/shared/hooks/use-schema-form";
import { FormAlert } from "@madela/ui/components/form-alert/form-alert";
import { PasswordField } from "@madela/ui/components/password-field/password-field";
import { SubmitButton } from "@madela/ui/components/submit-button/submit-button";
import { type FormEvent, useCallback } from "react";
import { getAuthErrorMessage } from "@/routes/_auth/-utils/get-auth-error-message";
import { newPasswordSchema } from "@/routes/_auth/forgot-password/-schemas/new-password-schema";
import { isInvalidCodeError } from "@/routes/_auth/forgot-password/-utils/is-invalid-code-error";

export interface NewPasswordFormProps {
  code: string;
  email: string;
  onCodeRejected: () => void;
  onSaved: () => void;
}

export function NewPasswordForm({
  code,
  email,
  onCodeRejected,
  onSaved,
}: NewPasswordFormProps) {
  const { clearFieldError, errors, validate } =
    useSchemaForm(newPasswordSchema);
  const { error, isPending, mutate } = useResetPassword();

  const handleError = useCallback(
    (failure: Error) => {
      if (isInvalidCodeError(failure)) {
        onCodeRejected();
      }
    },
    [onCodeRejected]
  );

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const values = validate(event.currentTarget);

      if (values && !isPending) {
        mutate(
          { code, email, password: values.password },
          { onError: handleError, onSuccess: onSaved }
        );
      }
    },
    [code, email, handleError, isPending, mutate, onSaved, validate]
  );

  return (
    <form
      className="flex flex-col gap-6"
      noValidate
      onInput={clearFieldError}
      onSubmit={handleSubmit}
    >
      <input
        autoComplete="username"
        hidden
        name="email"
        readOnly
        value={email}
      />

      <div className="flex flex-col gap-5">
        <PasswordField
          autoComplete="new-password"
          autoFocus
          error={errors.password}
          hideLabel="Esconder senha"
          hint="Pelo menos 8 caracteres e um número."
          label="Senha nova"
          name="password"
          showLabel="Mostrar senha"
        />

        <PasswordField
          autoComplete="new-password"
          error={errors.confirmation}
          hideLabel="Esconder senha repetida"
          label="Repita a senha nova"
          name="confirmation"
          showLabel="Mostrar senha repetida"
        />
      </div>

      {error ? (
        <FormAlert>
          {getAuthErrorMessage(
            error,
            "Não foi possível trocar a senha. Tente de novo em instantes."
          )}
        </FormAlert>
      ) : null}

      <SubmitButton isPending={isPending} pendingLabel="Salvando...">
        Salvar senha nova
      </SubmitButton>
    </form>
  );
}
