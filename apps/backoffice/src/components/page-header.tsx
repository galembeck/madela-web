import { SidebarToggle } from "@/components/sidebar/sidebar-toggle";

export interface PageHeaderProps {
  description?: string;
  hasSidebar?: boolean;
  title: string;
}

export function PageHeader({
  description,
  hasSidebar = true,
  title,
}: PageHeaderProps) {
  return (
    <header className="flex items-center gap-3">
      {hasSidebar ? <SidebarToggle /> : null}

      <div className="flex min-w-0 flex-col gap-2.5">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>

        {description ? (
          <p className="text-muted-foreground text-[15px]">{description}</p>
        ) : null}
      </div>
    </header>
  );
}
