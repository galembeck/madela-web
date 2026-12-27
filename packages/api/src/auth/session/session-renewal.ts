import {
  RENEW_BEFORE_MS,
  RENEWAL_LOCK_NAME,
} from "@madela/api/auth/constants/session";
import { refreshTokens } from "@madela/api/auth/requests/auth-requests";
import type { Session } from "@madela/api/auth/schemas/auth-schemas";
import { useSessionStore } from "@madela/api/auth/session/session-store";
import { ApiError } from "@madela/api/client/api-error";
import { HTTP_STATUS } from "@madela/shared/constants/http-status";

let pendingRenewal: Promise<Session> | null = null;

export const isAccessTokenValid = ({ expiresAtUtc }: Session) =>
  Date.parse(expiresAtUtc) - RENEW_BEFORE_MS > Date.now();

const isRejected = (error: unknown) =>
  error instanceof ApiError && error.status === HTTP_STATUS.UNAUTHORIZED;

const requireStoredSession = () => {
  const { session } = useSessionStore.getState();

  if (!session) {
    throw new ApiError(HTTP_STATUS.UNAUTHORIZED);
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
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED);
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
    ? navigator.locks.request(RENEWAL_LOCK_NAME, () => renew(staleAccessToken))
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
