import { formatArea } from "@madela/shared/utils/format";
import { cn } from "@madela/ui/lib/utils";

export interface SheetStripProps {
  area: number;
  className?: string;
  label: string;
  labelClassName?: string;
}

export function SheetStrip({
  area,
  className,
  label,
  labelClassName,
}: SheetStripProps) {
  return (
    <div
      className={cn("flex min-h-5 basis-0 items-center px-1.75", className)}
      style={{ flexGrow: area }}
    >
      <p
        className={cn(
          "text-ink flex gap-1.5 rounded-[1px] px-1.75 py-0.5 text-xs/3.75 font-medium",
          labelClassName
        )}
      >
        <span className="font-semibold">{label}</span>
        {formatArea(area)}
      </p>
    </div>
  );
}
