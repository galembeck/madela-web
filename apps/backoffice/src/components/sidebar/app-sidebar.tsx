import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
} from "@madela/ui/components/sidebar/sidebar";
import { SidebarHeader } from "@madela/ui/components/sidebar/sidebar-header";
import type { ReactNode } from "react";
import { AccountLink } from "@/components/sidebar/account-link";
import { BrandLink } from "@/components/sidebar/brand-link";
import { NavigationList } from "@/components/sidebar/navigation-list";
import { SignOutButton } from "@/components/sidebar/sign-out-button";
import { MAIN_NAVIGATION, SUPPORT_NAVIGATION } from "@/constants/navigation";

export interface AppSidebarProps {
  isCollapsed?: boolean;
  onNavigate?: () => void;
  trigger?: ReactNode;
}

export function AppSidebar({
  isCollapsed = false,
  onNavigate,
  trigger,
}: AppSidebarProps) {
  return (
    <Sidebar isCollapsed={isCollapsed}>
      <SidebarHeader className={trigger || isCollapsed ? undefined : "pl-3"}>
        {trigger}
        <BrandLink
          className={isCollapsed ? "w-10" : "w-15 lg:w-18.75"}
          onNavigate={onNavigate}
        />
      </SidebarHeader>

      <SidebarBody>
        <NavigationList
          items={MAIN_NAVIGATION}
          label="Menu principal"
          onNavigate={onNavigate}
        />
      </SidebarBody>

      <SidebarFooter>
        <NavigationList
          items={SUPPORT_NAVIGATION}
          label="Avisos e configurações"
          onNavigate={onNavigate}
        />

        <hr className="border-border" />

        <div className="flex flex-col gap-1">
          <AccountLink onNavigate={onNavigate} />
          <SignOutButton />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
