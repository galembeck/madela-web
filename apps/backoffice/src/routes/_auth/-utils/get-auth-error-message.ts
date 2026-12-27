import { ApiError } from "@madela/api/client/api-error";
import { HTTP_STATUS } from "@madela/shared/constants/http-status";

export function getAuthErrorMessage(error: Error, fallback: string) {
  return error instanceof ApiError &&
    error.status === HTTP_STATUS.TOO_MANY_REQUESTS
    ? "Muitas tentativas. Espere um minuto e tente de novo."
    : fallback;
}
