import { useSignOut } from "@madela/api/auth/hooks/use-sign-out";
import { SidebarItem } from "@madela/ui/components/sidebar/sidebar-item";
import { SidebarLabel } from "@madela/ui/components/sidebar/sidebar-label";
import { LogOutIcon } from "lucide-react";

export function SignOutButton() {
  const signOut = useSignOut();

  return (
    <SidebarItem label="Sair">
      <button onClick={signOut} type="button">
        <LogOutIcon aria-hidden="true" className="size-4.25 shrink-0" />
        <SidebarLabel>Sair</SidebarLabel>
      </button>
    </SidebarItem>
  );
}
