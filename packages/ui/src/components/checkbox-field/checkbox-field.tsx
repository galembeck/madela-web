import { cn } from "@madela/ui/lib/utils";
import { CheckIcon } from "lucide-react";
import { type ComponentProps, type ReactNode, useId } from "react";

export type CheckboxFieldProps = Omit<
  ComponentProps<"input">,
  "children" | "id" | "type"
> & {
  error?: string;
  label: ReactNode;
};

export function CheckboxField({
  className,
  error,
  label,
  ...props
}: CheckboxFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const hasError = Boolean(error);

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-start gap-2.5">
        <span className="relative size-5 shrink-0">
          <input
            aria-describedby={hasError ? errorId : undefined}
            aria-invalid={hasError || undefined}
            className="peer border-input bg-card checked:border-primary checked:bg-primary focus-visible:outline-ring size-full cursor-pointer appearance-none rounded-sm border focus-visible:outline-2 focus-visible:outline-offset-2"
            id={id}
            type="checkbox"
            {...props}
          />

          <CheckIcon
            aria-hidden="true"
            className="text-primary-foreground pointer-events-none absolute inset-0 m-auto hidden size-3.5 peer-checked:block"
          />
        </span>

        <label
          className="text-foreground cursor-pointer text-sm/5 font-medium"
          htmlFor={id}
        >
          {label}
        </label>
      </div>

      {hasError ? (
        <p className="text-destructive pl-7.5 text-[13px]/4.5" id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
