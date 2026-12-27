import { getApiConfig } from "@madela/api/client/api-config";
import { ApiError } from "@madela/api/client/api-error";
import { checkConnection } from "@madela/api/connection/check-connection";
import { useConnectionStore } from "@madela/api/connection/connection-store";
import { REQUEST_TIMEOUT_MS } from "@madela/api/constants/request";
import { HTTP_STATUS } from "@madela/shared/constants/http-status";
import type { z } from "zod";

export interface RequestOptions<TSchema extends z.ZodType> {
  body?: unknown;
  method?: "DELETE" | "GET" | "PATCH" | "POST" | "PUT";
  /** Use `z.undefined()` for endpoints that answer without content. */
  schema: TSchema;
  signal?: AbortSignal;
}

type SendRequestOptions<TSchema extends z.ZodType> = RequestOptions<TSchema> & {
  accessToken?: string;
};

const sendAndWatchConnection = async (
  url: URL,
  init: RequestInit,
  callerSignal?: AbortSignal
) => {
  try {
    const response = await fetch(url, init);

    if (response.status >= HTTP_STATUS.INTERNAL_SERVER_ERROR) {
      checkConnection();
    } else {
      useConnectionStore.getState().setIsOffline(false);
    }

    return response;
  } catch (error) {
    if (!callerSignal?.aborted) {
      checkConnection();
    }

    throw error;
  }
};

/** Sends a request as is. Screens' requests use `apiRequest`, which adds the session. */
export async function sendRequest<TSchema extends z.ZodType>(
  path: string,
  {
    accessToken,
    body,
    method = "GET",
    schema,
    signal,
  }: SendRequestOptions<TSchema>
): Promise<z.output<TSchema>> {
  const headers = new Headers({ Accept: "application/json" });

  if (body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  const response = await sendAndWatchConnection(
    new URL(path, getApiConfig().baseUrl),
    {
      body: body === undefined ? undefined : JSON.stringify(body),
      headers,
      method,
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    },
    signal
  );

  if (!response.ok) {
    throw new ApiError(response.status);
  }

  return schema.parse(
    response.status === HTTP_STATUS.NO_CONTENT
      ? undefined
      : await response.json()
  );
}
