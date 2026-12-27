import { ApiError } from "@madela/api/client/api-error";
import { MAX_RETRIES, STALE_TIME_MS } from "@madela/api/constants/request";
import { HTTP_STATUS } from "@madela/shared/constants/http-status";
import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";

const shouldRetry = (failureCount: number, error: Error) => {
  const isClientError =
    error instanceof ApiError &&
    error.status < HTTP_STATUS.INTERNAL_SERVER_ERROR;

  return !isClientError && failureCount < MAX_RETRIES;
};

const refreshPermissions = async (error: Error) => {
  if (error instanceof ApiError && error.status === HTTP_STATUS.FORBIDDEN) {
    await queryClient.invalidateQueries({ queryKey: ["auth", "current-user"] });
  }
};

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: shouldRetry, staleTime: STALE_TIME_MS },
  },
  mutationCache: new MutationCache({ onError: refreshPermissions }),
  queryCache: new QueryCache({ onError: refreshPermissions }),
});
