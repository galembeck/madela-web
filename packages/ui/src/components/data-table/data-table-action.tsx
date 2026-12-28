import { Button, type ButtonProps } from "@madela/ui/components/button/button";
import { cn } from "@madela/ui/lib/utils";

export type DataTableActionProps = Omit<
  ButtonProps,
  "aria-label" | "size" | "title" | "variant"
> & {
  label: string;
};

export function DataTableAction({
  className,
  label,
  ...props
}: DataTableActionProps) {
  return (
    <Button
      aria-label={label}
      className={cn("text-primary size-8 [&>svg]:size-4.5", className)}
      size="icon"
      title={label}
      variant="ghost"
      {...props}
    />
  );
}
