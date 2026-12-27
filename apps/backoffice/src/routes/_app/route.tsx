import { useSignOut } from "@madela/api/auth/use-sign-out";
import { Button } from "@madela/ui/components/button/button";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { requireSession } from "@/lib/route-guards";

export const Route = createFileRoute("/_app")({
  beforeLoad: requireSession,
  component: AppLayout,
});

function AppLayout() {
  const signOut = useSignOut();

  return (
    <main className="flex min-h-dvh items-start justify-between gap-6 p-10">
      <Outlet />

      <Button onClick={signOut} variant="outline">
        Sair
      </Button>
    </main>
  );
}
