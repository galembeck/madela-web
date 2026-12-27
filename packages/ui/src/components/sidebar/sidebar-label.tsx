import { useIsSidebarCollapsed } from "@madela/ui/components/sidebar/sidebar-context";
import { cn } from "@madela/ui/lib/utils";
import type { ComponentProps } from "react";

export function SidebarLabel({ className, ...props }: ComponentProps<"span">) {
  const isCollapsed = useIsSidebarCollapsed();

  return (
    <span
      className={cn(isCollapsed ? "sr-only" : "min-w-0 truncate", className)}
      {...props}
    />
  );
}
