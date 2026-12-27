import { SidebarTrigger } from "@madela/ui/components/sidebar/sidebar-trigger";
import { useSidebarStore } from "@/stores/sidebar-store";

export function SidebarToggle() {
  const isCollapsed = useSidebarStore((state) => state.isCollapsed);
  const toggle = useSidebarStore((state) => state.toggle);

  return (
    <SidebarTrigger
      aria-expanded={!isCollapsed}
      className="-ml-2.75 hidden lg:inline-flex"
      label={isCollapsed ? "Expandir menu" : "Recolher menu"}
      onClick={toggle}
    />
  );
}
