import { SidebarItem } from "@madela/ui/components/sidebar/sidebar-item";
import { SidebarLabel } from "@madela/ui/components/sidebar/sidebar-label";
import { Link } from "@tanstack/react-router";
import type { NavigationItem } from "@/constants/navigation";

export interface NavigationListProps {
  items: readonly NavigationItem[];
  label: string;
  onNavigate?: () => void;
}

export function NavigationList({
  items,
  label,
  onNavigate,
}: NavigationListProps) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-col gap-1">
        {items.map(({ icon: Icon, label: itemLabel, to }) => (
          <li key={to}>
            <SidebarItem label={itemLabel}>
              <Link
                activeOptions={{ exact: to === "/" }}
                onClick={onNavigate}
                to={to}
              >
                <Icon aria-hidden="true" className="size-4.25 shrink-0" />
                <SidebarLabel>{itemLabel}</SidebarLabel>
              </Link>
            </SidebarItem>
          </li>
        ))}
      </ul>
    </nav>
  );
}
