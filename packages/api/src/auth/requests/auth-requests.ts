import {
  type Credentials,
  type PasswordReset,
  type Session,
  sessionSchema,
} from "@madela/api/auth/schemas/auth-schemas";
import { noContentSchema } from "@madela/api/client/no-content-schema";
import { sendRequest } from "@madela/api/client/send-request";

export function signIn({ email, password }: Credentials) {
  return sendRequest("/auth/login", {
    body: { email, password },
    method: "POST",
    schema: sessionSchema,
  });
}

export function refreshTokens(refreshToken: string) {
  return sendRequest("/auth/refresh", {
    body: { refreshToken },
    method: "POST",
    schema: sessionSchema,
  });
}

export function revokeSession({ accessToken, refreshToken }: Session) {
  return sendRequest("/auth/revoke", {
    accessToken,
    body: { refreshToken },
    method: "POST",
    schema: noContentSchema,
  });
}

export function requestPasswordCode(email: string) {
  return sendRequest("/auth/password-recovery", {
    body: { email },
    method: "POST",
    schema: noContentSchema,
  });
}

export function verifyPasswordCode({
  code,
  email,
}: Omit<PasswordReset, "password">) {
  return sendRequest("/auth/verify-recovery-code", {
    body: { code, email },
    method: "POST",
    schema: noContentSchema,
  });
}

export function resetPassword({ code, email, password }: PasswordReset) {
  return sendRequest("/auth/recover-password", {
    body: { code, email, password },
    method: "POST",
    schema: noContentSchema,
  });
}
