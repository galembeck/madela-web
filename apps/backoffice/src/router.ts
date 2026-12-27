import { queryClient } from "@madela/api/query/query-client";
import { createRouter } from "@tanstack/react-router";
import { RouteError } from "@/components/route-error";
import { routeTree } from "@/routeTree.gen";

export const router = createRouter({
  context: { queryClient },
  defaultErrorComponent: RouteError,
  defaultPreload: "intent",
  defaultPreloadStaleTime: 0,
  routeTree,
  scrollRestoration: true,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
