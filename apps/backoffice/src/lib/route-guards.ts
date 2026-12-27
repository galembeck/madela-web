import { getActiveSession } from "@madela/api/auth/session/session-store";
import { useConnectionStore } from "@madela/api/connection/connection-store";
import { redirect } from "@tanstack/react-router";
import { signInSearchSchema } from "@/routes/_auth/sign-in/-schemas/sign-in-search-schema";

export interface RouteGuardOptions {
  location: { href: string; search: unknown };
}

const canUseSession = () =>
  getActiveSession() !== null && !useConnectionStore.getState().isOffline;

export function requireSession({ location }: RouteGuardOptions) {
  if (!canUseSession()) {
    throw redirect({ search: { redirect: location.href }, to: "/sign-in" });
  }
}

export function requireNoSession({ location }: RouteGuardOptions) {
  if (canUseSession()) {
    const { data } = signInSearchSchema.safeParse(location.search);
    throw redirect({ href: data?.redirect ?? "/" });
  }
}
