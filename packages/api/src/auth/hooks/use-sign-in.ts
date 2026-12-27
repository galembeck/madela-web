import { signIn } from "@madela/api/auth/requests/auth-requests";
import type { Credentials } from "@madela/api/auth/schemas/auth-schemas";
import { useSessionStore } from "@madela/api/auth/session/session-store";
import { useMutation } from "@tanstack/react-query";

export interface SignInInput extends Credentials {
  remember: boolean;
}

export function useSignIn() {
  const startSession = useSessionStore((state) => state.startSession);

  return useMutation({
    mutationFn: (input: SignInInput) => signIn(input),
    mutationKey: ["auth", "sign-in"],
    onSuccess: (session, { remember }) => startSession(session, remember),
  });
}
