import { ApiError } from "@madela/api/client/api-error";
import { HTTP_STATUS } from "@madela/shared/constants/http-status";

export function isInvalidCodeError(error: Error) {
  return (
    error instanceof ApiError &&
    error.status === HTTP_STATUS.UNPROCESSABLE_CONTENT
  );
}
