import { SidebarContext } from "@madela/ui/components/sidebar/sidebar-context";
import { TooltipProvider } from "@madela/ui/components/tooltip/tooltip";
import { TOOLTIP_DELAY_MS } from "@madela/ui/constants/tooltip";
import { cn } from "@madela/ui/lib/utils";
import type { ComponentProps } from "react";

export interface SidebarProps extends ComponentProps<"div"> {
  isCollapsed?: boolean;
}

export function Sidebar({
  className,
  isCollapsed = false,
  ...props
}: SidebarProps) {
  return (
    <SidebarContext value={isCollapsed}>
      <TooltipProvider delayDuration={TOOLTIP_DELAY_MS}>
        <div
          className={cn(
            "bg-secondary text-secondary-foreground flex h-full flex-col gap-4 px-3.5 pt-2.5 pb-4 lg:gap-6 lg:pt-6 lg:pb-4.5",
            className
          )}
          {...props}
        />
      </TooltipProvider>
    </SidebarContext>
  );
}

export function SidebarBody({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "min-h-0 grow [scrollbar-width:thin] overflow-x-hidden overflow-y-auto",
        className
      )}
      {...props}
    />
  );
}

export function SidebarFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex shrink-0 flex-col gap-2.5", className)}
      {...props}
    />
  );
}
