import { getApiConfig } from "@madela/api/client/api-config";
import { ApiError } from "@madela/api/client/api-error";
import type { z } from "zod";

const REQUEST_TIMEOUT_MS = 15_000;
const NO_CONTENT = 204;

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
  const response = await fetch(new URL(path, getApiConfig().baseUrl), {
    body: body === undefined ? undefined : JSON.stringify(body),
    headers,
    method,
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });

  if (!response.ok) {
    throw new ApiError(response.status);
  }

  return schema.parse(
    response.status === NO_CONTENT ? undefined : await response.json()
  );
}
