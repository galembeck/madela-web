import { createFileRoute, Outlet } from "@tanstack/react-router";
import { requireNoSession } from "@/lib/route-guards";
import { BrandCollage } from "@/routes/_auth/-components/brand-collage";

export const Route = createFileRoute("/_auth")({
  beforeLoad: requireNoSession,
  component: AuthLayout,
});

function AuthLayout() {
  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <BrandCollage />

      <main className="flex grow items-center justify-center px-6 py-10 lg:w-5/12 lg:grow-0">
        <div className="w-full max-w-100">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
