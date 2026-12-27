import { getActiveSession } from "@madela/api/auth/session-store";
import { redirect } from "@tanstack/react-router";

export function requireSession({ location }: { location: { href: string } }) {
  if (!getActiveSession()) {
    throw redirect({ search: { redirect: location.href }, to: "/sign-in" });
  }
}

export function requireNoSession() {
  if (getActiveSession()) {
    throw redirect({ to: "/" });
  }
}
