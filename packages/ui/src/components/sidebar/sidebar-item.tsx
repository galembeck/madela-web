import { useIsSidebarCollapsed } from "@madela/ui/components/sidebar/sidebar-context";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@madela/ui/components/tooltip/tooltip";
import {
  SIDEBAR_ITEM_BASE_STYLES,
  SIDEBAR_ITEM_VARIANT_STYLES,
} from "@madela/ui/constants/sidebar-item-styles";
import { cn } from "@madela/ui/lib/utils";
import type { ReactElement } from "react";

export interface SidebarItemProps {
  children: ReactElement;
  className?: string;
  label: string;
  variant?: keyof typeof SIDEBAR_ITEM_VARIANT_STYLES;
}

export function SidebarItem({
  children,
  className,
  label,
  variant = "link",
}: SidebarItemProps) {
  const isCollapsed = useIsSidebarCollapsed();

  return (
    <Tooltip>
      <TooltipTrigger
        asChild
        className={cn(
          SIDEBAR_ITEM_BASE_STYLES,
          SIDEBAR_ITEM_VARIANT_STYLES[variant],
          isCollapsed && "justify-center px-0",
          className
        )}
      >
        {children}
      </TooltipTrigger>

      {isCollapsed ? (
        <TooltipContent side="right">{label}</TooltipContent>
      ) : null}
    </Tooltip>
  );
}
