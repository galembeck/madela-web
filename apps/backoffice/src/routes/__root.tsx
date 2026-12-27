import { Toaster } from "@madela/ui/components/toaster/toaster";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { ConnectionToast } from "@/components/connection-toast";
import type { RouterContext } from "@/context/router-context";
import { NotFoundPage } from "@/routes/_error/not-found/-components/not-found-page";

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
});

function RootLayout() {
  return (
    <>
      <Outlet />
      <ConnectionToast />
      <Toaster closeLabel="Fechar aviso" containerAriaLabel="Notificações" />
      <ReactQueryDevtools />
      <TanStackRouterDevtools
        position="bottom-right"
        toggleButtonProps={{ style: { margin: "0 72px 0 0" } }}
      />
    </>
  );
}
