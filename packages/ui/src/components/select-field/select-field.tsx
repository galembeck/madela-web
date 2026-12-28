import { cn } from "@madela/ui/lib/utils";
import { ChevronDownIcon } from "lucide-react";
import { type ComponentProps, useId } from "react";

export interface SelectFieldOption {
  label: string;
  value: string;
}

export type SelectFieldProps = Omit<
  ComponentProps<"select">,
  "children" | "id"
> & {
  error?: string;
  label: string;
  options: SelectFieldOption[];
  /** First choice, with an empty value. */
  placeholder?: string;
};

export function SelectField({
  className,
  error,
  label,
  options,
  placeholder,
  ...props
}: SelectFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        className="text-foreground text-[13px]/4 font-semibold"
        htmlFor={id}
      >
        {label}
      </label>

      <div className="relative">
        <select
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error) || undefined}
          className="border-input bg-card text-foreground focus-visible:border-ring focus-visible:inset-ring-ring aria-invalid:border-destructive aria-invalid:focus-visible:inset-ring-destructive h-11.5 w-full cursor-pointer appearance-none rounded-md border pr-10 pl-3.5 text-base/5 font-medium text-ellipsis transition-[border-color,box-shadow] outline-none focus-visible:inset-ring-1 lg:text-sm/5"
          id={id}
          {...props}
        >
          {placeholder === undefined ? null : (
            <option value="">{placeholder}</option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDownIcon
          aria-hidden="true"
          className="text-muted-foreground pointer-events-none absolute inset-y-0 right-3.5 my-auto size-4.5"
        />
      </div>

      {error ? (
        <p className="text-destructive text-[13px]/4.5" id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
