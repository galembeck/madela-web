import { Button, type ButtonProps } from "@madela/ui/components/button/button";
import { cn } from "@madela/ui/lib/utils";
import { PanelLeftIcon } from "lucide-react";

export type SidebarTriggerProps = Omit<
  ButtonProps,
  "aria-label" | "children" | "size" | "variant"
> & {
  label: string;
};

export function SidebarTrigger({
  className,
  label,
  ...props
}: SidebarTriggerProps) {
  return (
    <Button
      aria-label={label}
      className={cn(
        "hover:bg-border/60 size-11 cursor-pointer lg:size-10",
        className
      )}
      size="icon"
      title={label}
      variant="ghost"
      {...props}
    >
      <PanelLeftIcon aria-hidden="true" className="size-4.5" />
    </Button>
  );
}
