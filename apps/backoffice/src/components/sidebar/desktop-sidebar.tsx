import { cn } from "@madela/ui/lib/utils";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { useSidebarStore } from "@/stores/sidebar-store";

export function DesktopSidebar() {
  const isCollapsed = useSidebarStore((state) => state.isCollapsed);

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-dvh shrink-0 overflow-hidden transition-[width] duration-200 motion-reduce:transition-none lg:block",
        isCollapsed ? "w-17" : "w-56"
      )}
    >
      <AppSidebar isCollapsed={isCollapsed} />
    </aside>
  );
}
