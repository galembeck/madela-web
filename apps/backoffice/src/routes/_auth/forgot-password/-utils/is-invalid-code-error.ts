import { ApiError } from "@madela/api/client/api-error";

const INVALID_CODE = 422;

export function isInvalidCodeError(error: Error) {
  return error instanceof ApiError && error.status === INVALID_CODE;
}
