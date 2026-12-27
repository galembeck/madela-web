import { createFileRoute, Outlet } from "@tanstack/react-router";
import { requireSession } from "@/lib/route-guards";

export const Route = createFileRoute("/_workshop")({
  beforeLoad: requireSession,
  component: WorkshopLayout,
});

function WorkshopLayout() {
  return (
    <main className="min-h-dvh p-6">
      <Outlet />
    </main>
  );
}
