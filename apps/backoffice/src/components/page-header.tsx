import type { ReactNode } from "react";
import { SidebarToggle } from "@/components/sidebar/sidebar-toggle";

export interface PageHeaderProps {
  actions?: ReactNode;
  children?: ReactNode;
  description?: string;
  hasSidebar?: boolean;
  title: string;
}

export function PageHeader({
  actions,
  children,
  description,
  hasSidebar = true,
  title,
}: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        {hasSidebar ? <SidebarToggle /> : null}

        <div className="flex min-w-0 flex-col gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h1>

          {description ? (
            <p className="text-muted-foreground text-[15px]">{description}</p>
          ) : null}
        </div>

        {children}
      </div>

      {actions}
    </header>
  );
}
