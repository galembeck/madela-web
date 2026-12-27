import { useSignIn } from "@madela/api/auth/hooks/use-sign-in";
import { ApiError } from "@madela/api/client/api-error";
import { HTTP_STATUS } from "@madela/shared/constants/http-status";
import { useSchemaForm } from "@madela/shared/hooks/use-schema-form";
import { CheckboxField } from "@madela/ui/components/checkbox-field/checkbox-field";
import { FormAlert } from "@madela/ui/components/form-alert/form-alert";
import { PasswordField } from "@madela/ui/components/password-field/password-field";
import { SubmitButton } from "@madela/ui/components/submit-button/submit-button";
import { TextField } from "@madela/ui/components/text-field/text-field";
import { Link, useRouter } from "@tanstack/react-router";
import { type FormEvent, useCallback } from "react";
import { getAuthErrorMessage } from "@/routes/_auth/-utils/get-auth-error-message";
import { signInSchema } from "@/routes/_auth/sign-in/-schemas/sign-in-schema";

const getErrorMessage = (error: Error) => {
  if (error instanceof ApiError && error.status === HTTP_STATUS.UNAUTHORIZED) {
    return "E-mail ou senha incorretos.";
  }

  return getAuthErrorMessage(
    error,
    "Não foi possível entrar agora. Tente de novo em instantes."
  );
};

export interface SignInFormProps {
  redirectTo?: string;
}

export function SignInForm({ redirectTo = "/" }: SignInFormProps) {
  const { clearFieldError, errors, validate } = useSchemaForm(signInSchema);
  const { error, isPending, mutate } = useSignIn();
  const { history } = useRouter();

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const values = validate(event.currentTarget);

      if (values && !isPending) {
        mutate(values, { onSuccess: () => history.replace(redirectTo) });
      }
    },
    [history, isPending, mutate, redirectTo, validate]
  );

  return (
    <form
      className="flex flex-col gap-6"
      noValidate
      onInput={clearFieldError}
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-5">
        <TextField
          autoCapitalize="none"
          autoComplete="username"
          error={errors.email}
          label="E-mail"
          name="email"
          placeholder="voce@madelapet.com.br"
          spellCheck={false}
          type="email"
        />

        <PasswordField
          autoComplete="current-password"
          error={errors.password}
          hideLabel="Esconder senha"
          label="Senha"
          name="password"
          placeholder="••••••••"
          showLabel="Mostrar senha"
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <CheckboxField
          defaultChecked
          label="Manter conectado"
          name="remember"
        />

        <Link
          className="text-primary text-sm/5 font-semibold hover:underline"
          to="/forgot-password"
        >
          Esqueci a senha
        </Link>
      </div>

      {error ? <FormAlert>{getErrorMessage(error)}</FormAlert> : null}

      <SubmitButton isPending={isPending} pendingLabel="Entrando...">
        Entrar
      </SubmitButton>
    </form>
  );
}
