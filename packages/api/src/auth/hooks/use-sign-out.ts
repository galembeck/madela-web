import {
  refreshTokens,
  revokeSession,
} from "@madela/api/auth/requests/auth-requests";
import { isAccessTokenValid } from "@madela/api/auth/session/session-renewal";
import { useSessionStore } from "@madela/api/auth/session/session-store";
import { useMutation } from "@tanstack/react-query";
import { useCallback } from "react";

const signOut = async () => {
  await useSessionStore.persist.rehydrate();
  const { endSession, session } = useSessionStore.getState();
  endSession();

  if (session) {
    await revokeSession(
      isAccessTokenValid(session)
        ? session
        : await refreshTokens(session.refreshToken)
    );
  }
};

/** Signs out here at once, then ends the session in the API. */
export function useSignOut() {
  const { mutate } = useMutation({
    mutationFn: signOut,
    mutationKey: ["auth", "sign-out"],
  });

  return useCallback(() => mutate(), [mutate]);
}
