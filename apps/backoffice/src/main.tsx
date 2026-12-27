import { useSessionStore } from "@madela/api/auth/session/session-store";
import { configureApi } from "@madela/api/client/api-config";
import { useConnectionStore } from "@madela/api/connection/connection-store";
import { queryClient } from "@madela/api/query/query-client";
import { applyTheme } from "@madela/shared/utils/theme";
import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { env } from "@/lib/env";
import { router } from "@/router";
import "@/index.css";

const root = document.querySelector("#root");

if (!root) {
  throw new Error("Root element not found");
}

configureApi({ baseUrl: env.VITE_API_URL });
applyTheme("light", { persist: false });

useSessionStore.subscribe(async ({ session }, previous) => {
  if (previous.session && !session) {
    queryClient.clear();
    await router.invalidate();
  }
});

useConnectionStore.subscribe(async ({ isOffline }, previous) => {
  if (previous.isOffline !== isOffline) {
    await router.invalidate();
  }
});

createRoot(root).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>
);
