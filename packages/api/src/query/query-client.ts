import { ApiError } from "@madela/api/client/api-error";
import { QueryClient } from "@tanstack/react-query";

const MAX_RETRIES = 2;
const FIRST_SERVER_ERROR = 500;
const STALE_TIME_MS = 30_000;

const shouldRetry = (failureCount: number, error: Error) => {
  const isClientError =
    error instanceof ApiError && error.status < FIRST_SERVER_ERROR;

  return !isClientError && failureCount < MAX_RETRIES;
};

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: shouldRetry, staleTime: STALE_TIME_MS },
  },
});
