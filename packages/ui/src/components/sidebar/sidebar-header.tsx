import { useIsSidebarCollapsed } from "@madela/ui/components/sidebar/sidebar-context";
import { cn } from "@madela/ui/lib/utils";
import type { ComponentProps } from "react";

export function SidebarHeader({ className, ...props }: ComponentProps<"div">) {
  const isCollapsed = useIsSidebarCollapsed();

  return (
    <div
      className={cn(
        "flex shrink-0",
        isCollapsed ? "flex-col items-center gap-2.5" : "items-start gap-2",
        className
      )}
      {...props}
    />
  );
}
