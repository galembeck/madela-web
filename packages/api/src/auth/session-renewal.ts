import { refreshTokens } from "@madela/api/auth/auth-requests";
import type { Session } from "@madela/api/auth/auth-schemas";
import { useSessionStore } from "@madela/api/auth/session-store";
import { ApiError } from "@madela/api/client/api-error";

const UNAUTHORIZED = 401;
const RENEW_BEFORE_MS = 30_000;
const LOCK_NAME = "madela-session-renewal";

let pendingRenewal: Promise<Session> | null = null;

export const isAccessTokenValid = ({ expiresAtUtc }: Session) =>
  Date.parse(expiresAtUtc) - RENEW_BEFORE_MS > Date.now();

const isRejected = (error: unknown) =>
  error instanceof ApiError && error.status === UNAUTHORIZED;

const requireStoredSession = () => {
  const { session } = useSessionStore.getState();

  if (!session) {
    throw new ApiError(UNAUTHORIZED);
  }

  return session;
};

// Tabs share remembered sessions and each refresh token works once, so read
// the saved session again: another tab may have renewed it already.
const renew = async (staleAccessToken: string): Promise<Session> => {
  await useSessionStore.persist.rehydrate();
  const current = requireStoredSession();

  if (current.accessToken !== staleAccessToken && isAccessTokenValid(current)) {
    return current;
  }

  try {
    const renewed = await refreshTokens(current.refreshToken);
    const { remember, session, startSession } = useSessionStore.getState();

    if (session?.refreshToken !== current.refreshToken) {
      throw new ApiError(UNAUTHORIZED);
    }

    startSession(renewed, remember);
    return renewed;
  } catch (error) {
    const { endSession, session } = useSessionStore.getState();

    if (isRejected(error) && session?.refreshToken === current.refreshToken) {
      endSession();
    }

    throw error;
  }
};

// Browsers only offer locks on HTTPS and localhost.
const renewInLock = (staleAccessToken: string): Promise<Session> =>
  "locks" in navigator
    ? navigator.locks.request(LOCK_NAME, () => renew(staleAccessToken))
    : renew(staleAccessToken);

/** Replaces the session. Calls made at the same time share one request. */
export function renewSession(staleAccessToken: string): Promise<Session> {
  pendingRenewal ??= renewInLock(staleAccessToken).finally(() => {
    pendingRenewal = null;
  });

  return pendingRenewal;
}

export async function getValidSession(): Promise<Session> {
  const session = requireStoredSession();

  return isAccessTokenValid(session)
    ? session
    : await renewSession(session.accessToken);
}
