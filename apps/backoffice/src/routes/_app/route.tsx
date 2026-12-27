import { createFileRoute, Outlet } from "@tanstack/react-router";
import { DesktopSidebar } from "@/components/sidebar/desktop-sidebar";
import { MobileHeader } from "@/components/sidebar/mobile-header";
import { requireSession } from "@/lib/route-guards";
import { usePermissionRefresh } from "@/lib/use-permission-refresh";

export const Route = createFileRoute("/_app")({
  beforeLoad: requireSession,
  component: AppLayout,
});

function AppLayout() {
  usePermissionRefresh();

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <MobileHeader />
      <DesktopSidebar />

      <main className="min-w-0 grow px-5 py-6 lg:px-10 lg:pt-9 lg:pb-14">
        <Outlet />
      </main>
    </div>
  );
}
