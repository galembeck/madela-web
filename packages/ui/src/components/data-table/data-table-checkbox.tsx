import { CheckIcon, MinusIcon } from "lucide-react";
import { type ChangeEventHandler, useEffect, useRef } from "react";

export interface DataTableCheckboxProps {
  checked: boolean;
  indeterminate?: boolean;
  label: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

export function DataTableCheckbox({
  checked,
  indeterminate = false,
  label,
  onChange,
}: DataTableCheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const Mark = indeterminate ? MinusIcon : CheckIcon;

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <span className="relative block size-5">
      <input
        aria-label={label}
        checked={checked}
        className="peer border-input bg-card checked:border-primary checked:bg-primary indeterminate:border-primary indeterminate:bg-primary focus-visible:outline-ring size-full cursor-pointer appearance-none rounded-sm border focus-visible:outline-2 focus-visible:outline-offset-2"
        onChange={onChange}
        ref={inputRef}
        type="checkbox"
      />
      <Mark
        aria-hidden="true"
        className="text-primary-foreground pointer-events-none absolute inset-0 m-auto hidden size-3.5 peer-checked:block peer-indeterminate:block"
      />
    </span>
  );
}
