import { useCurrentUser } from "@madela/api/auth/hooks/use-current-user";
import { USER_ROLE_LABELS } from "@madela/shared/enums/user-role";
import { getInitials } from "@madela/shared/utils/get-initials";
import { SidebarItem } from "@madela/ui/components/sidebar/sidebar-item";
import { SidebarLabel } from "@madela/ui/components/sidebar/sidebar-label";
import { Link } from "@tanstack/react-router";
import { UserIcon } from "lucide-react";

export interface AccountLinkProps {
  onNavigate?: () => void;
}

export function AccountLink({ onNavigate }: AccountLinkProps) {
  const { data: user } = useCurrentUser();

  return (
    <SidebarItem className="p-2" label="Minha conta" variant="account">
      <Link onClick={onNavigate} to="/account">
        <span
          aria-hidden="true"
          className="bg-copper-light text-ink flex size-8.5 shrink-0 items-center justify-center rounded-md text-[13px]/4.5 font-semibold"
        >
          {user ? getInitials(user.name) : <UserIcon className="size-4.25" />}
        </span>

        <SidebarLabel className="flex flex-col gap-0.5">
          <span className="truncate font-semibold">
            {user?.name ?? "Minha conta"}
          </span>

          {user ? (
            <span className="text-muted-foreground truncate text-[11px]/3.5">
              {USER_ROLE_LABELS[user.role]}
            </span>
          ) : null}
        </SidebarLabel>
      </Link>
    </SidebarItem>
  );
}
