import { ApiError } from "@madela/api/client/api-error";

const TOO_MANY_REQUESTS = 429;

export function getAuthErrorMessage(error: Error, fallback: string) {
  return error instanceof ApiError && error.status === TOO_MANY_REQUESTS
    ? "Muitas tentativas. Espere um minuto e tente de novo."
    : fallback;
}
