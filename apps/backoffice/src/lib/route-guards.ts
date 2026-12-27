import { currentUserQuery } from "@madela/api/auth/queries/current-user-query";
import { getActiveSession } from "@madela/api/auth/session/session-store";
import { useConnectionStore } from "@madela/api/connection/connection-store";
import { hasPermission } from "@madela/shared/utils/has-permission";
import { redirect } from "@tanstack/react-router";
import type { RouterContext } from "@/context/router-context";
import { ForbiddenError } from "@/lib/forbidden-error";
import { signInSearchSchema } from "@/routes/_auth/sign-in/-schemas/sign-in-search-schema";

export interface RouteGuardOptions {
  context: RouterContext;
  location: { href: string; search: unknown };
}

const canUseSession = () =>
  getActiveSession() !== null && !useConnectionStore.getState().isOffline;

export async function requireSession({ context, location }: RouteGuardOptions) {
  const signIn = redirect({
    search: { redirect: location.href },
    to: "/sign-in",
  });

  if (!canUseSession()) {
    throw signIn;
  }

  try {
    await context.queryClient.ensureQueryData(currentUserQuery);
  } catch (error) {
    throw canUseSession() ? error : signIn;
  }
}

export function requireNoSession({
  location,
}: Pick<RouteGuardOptions, "location">) {
  if (canUseSession()) {
    const { data } = signInSearchSchema.safeParse(location.search);
    throw redirect({ href: data?.redirect ?? "/" });
  }
}

export function requirePermission(permission: string) {
  return async ({ context }: Pick<RouteGuardOptions, "context">) => {
    const { permissions } =
      await context.queryClient.ensureQueryData(currentUserQuery);

    if (!hasPermission(permissions, permission)) {
      throw new ForbiddenError();
    }
  };
}
