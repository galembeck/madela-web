import { useVerifyPasswordCode } from "@madela/api/auth/hooks/use-verify-password-code";
import { useSchemaForm } from "@madela/shared/hooks/use-schema-form";
import { Button } from "@madela/ui/components/button/button";
import { FormAlert } from "@madela/ui/components/form-alert/form-alert";
import { OtpField } from "@madela/ui/components/otp-field/otp-field";
import { SubmitButton } from "@madela/ui/components/submit-button/submit-button";
import { type FormEvent, useCallback } from "react";
import { CODE_LENGTH } from "@/routes/_auth/-constants/field-limits";
import { getAuthErrorMessage } from "@/routes/_auth/-utils/get-auth-error-message";
import { REJECTED_CODE_MESSAGE } from "@/routes/_auth/forgot-password/-constants/messages";
import { codeSchema } from "@/routes/_auth/forgot-password/-schemas/code-schema";
import { isInvalidCodeError } from "@/routes/_auth/forgot-password/-utils/is-invalid-code-error";

const getErrorMessage = (error: Error) =>
  isInvalidCodeError(error)
    ? REJECTED_CODE_MESSAGE
    : getAuthErrorMessage(
        error,
        "Não foi possível conferir o código. Tente de novo em instantes."
      );

export interface CodeFormProps {
  email: string;
  isCodeRejected: boolean;
  onContinue: (code: string) => void;
  onRequestAnother: () => void;
}

export function CodeForm({
  email,
  isCodeRejected,
  onContinue,
  onRequestAnother,
}: CodeFormProps) {
  const { clearFieldError, errors, validate } = useSchemaForm(codeSchema);
  const { error, isPending, mutate } = useVerifyPasswordCode();
  const rejectedMessage = isCodeRejected ? REJECTED_CODE_MESSAGE : null;
  const alertMessage = error ? getErrorMessage(error) : rejectedMessage;

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const values = validate(event.currentTarget);

      if (values && !isPending) {
        const { code } = values;
        mutate({ code, email }, { onSuccess: () => onContinue(code) });
      }
    },
    [email, isPending, mutate, onContinue, validate]
  );

  return (
    <form
      className="flex flex-col gap-6"
      noValidate
      onInput={clearFieldError}
      onSubmit={handleSubmit}
    >
      {alertMessage ? <FormAlert>{alertMessage}</FormAlert> : null}

      <OtpField
        autoFocus
        error={errors.code}
        hint="Não chegou? Veja no spam ou peça outro depois de um minuto."
        label="Código"
        length={CODE_LENGTH}
        name="code"
      />

      <div className="flex flex-col gap-3">
        <SubmitButton isPending={isPending} pendingLabel="Conferindo...">
          Continuar
        </SubmitButton>

        <Button onClick={onRequestAnother} variant="outline">
          Pedir outro código
        </Button>
      </div>
    </form>
  );
}
