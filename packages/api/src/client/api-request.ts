import {
  getValidSession,
  renewSession,
} from "@madela/api/auth/session-renewal";
import { ApiError } from "@madela/api/client/api-error";
import {
  type RequestOptions,
  sendRequest,
} from "@madela/api/client/send-request";
import type { z } from "zod";

const UNAUTHORIZED = 401;

/** Sends a request as the signed-in user, renewing the session when needed. */
export async function apiRequest<TSchema extends z.ZodType>(
  path: string,
  options: RequestOptions<TSchema>
): Promise<z.output<TSchema>> {
  const { accessToken } = await getValidSession();

  try {
    return await sendRequest(path, { ...options, accessToken });
  } catch (error) {
    if (!(error instanceof ApiError && error.status === UNAUTHORIZED)) {
      throw error;
    }
  }

  const renewed = await renewSession(accessToken);
  return sendRequest(path, { ...options, accessToken: renewed.accessToken });
}
