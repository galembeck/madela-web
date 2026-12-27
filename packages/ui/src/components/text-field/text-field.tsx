import { cn } from "@madela/ui/lib/utils";
import { type ComponentProps, type ReactNode, useId } from "react";

export type TextFieldProps = Omit<ComponentProps<"input">, "id"> & {
  error?: string;
  hint?: string;
  label: string;
  trailing?: ReactNode;
};

export function TextField({
  className,
  error,
  hint,
  label,
  trailing,
  ...props
}: TextFieldProps) {
  const id = useId();
  const descriptionId = `${id}-description`;
  const description = error ?? hint;
  const hasError = Boolean(error);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        className="text-foreground text-[13px]/4 font-semibold"
        htmlFor={id}
      >
        {label}
      </label>

      <div className="relative">
        <input
          aria-describedby={description ? descriptionId : undefined}
          aria-invalid={hasError || undefined}
          className={cn(
            "border-input bg-card text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:inset-ring-ring aria-invalid:border-destructive aria-invalid:focus-visible:inset-ring-destructive h-11.5 w-full rounded-md border px-3.5 text-base/5 font-medium transition-[border-color,box-shadow] outline-none focus-visible:inset-ring-1 lg:text-sm/5",
            trailing ? "pr-12" : null
          )}
          id={id}
          {...props}
        />

        {trailing ? (
          <div className="absolute inset-y-0 right-1.5 flex items-center">
            {trailing}
          </div>
        ) : null}
      </div>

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
