import { CODE_SEPARATORS_PATTERN } from "@madela/shared/constants/patterns";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@madela/ui/components/input-otp/input-otp";
import { cn } from "@madela/ui/lib/utils";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import { useId } from "react";

const removeSeparators = (pasted: string) =>
  pasted.replace(CODE_SEPARATORS_PATTERN, "");

export interface OtpFieldProps {
  autoFocus?: boolean;
  className?: string;
  error?: string;
  hint?: string;
  label: string;
  length: number;
  name: string;
}

export function OtpField({
  autoFocus,
  className,
  error,
  hint,
  label,
  length,
  name,
}: OtpFieldProps) {
  const id = useId();
  const descriptionId = `${id}-description`;
  const description = error ?? hint;
  const hasError = Boolean(error);
  const slots = Array.from({ length }, (_, index) => index);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        className="text-foreground text-[13px]/4 font-semibold"
        htmlFor={id}
      >
        {label}
      </label>

      <InputOTP
        aria-describedby={description ? descriptionId : undefined}
        aria-invalid={hasError || undefined}
        autoCapitalize="characters"
        autoComplete="one-time-code"
        autoFocus={autoFocus}
        id={id}
        inputMode="text"
        maxLength={length}
        name={name}
        pasteTransformer={removeSeparators}
        pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
        spellCheck={false}
      >
        <InputOTPGroup>
          {slots.map((index) => (
            <InputOTPSlot
              aria-invalid={hasError || undefined}
              className="uppercase"
              index={index}
              key={index}
            />
          ))}
        </InputOTPGroup>
      </InputOTP>

      {description ? (
        <p
          className={cn(
            "text-[13px]/4.5",
            hasError ? "text-destructive" : "text-muted-foreground"
          )}
          id={descriptionId}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
