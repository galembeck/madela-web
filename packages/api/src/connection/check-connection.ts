import { getApiConfig } from "@madela/api/client/api-config";
import { useConnectionStore } from "@madela/api/connection/connection-store";
import {
  HEALTH_CHECK_PATH,
  HEALTH_CHECK_TIMEOUT_MS,
} from "@madela/api/connection/constants/health-check";
import { HTTP_STATUS } from "@madela/shared/constants/http-status";

let pendingCheck: Promise<boolean> | null = null;

const isApiAvailable = async () => {
  try {
    const { status } = await fetch(
      new URL(HEALTH_CHECK_PATH, getApiConfig().baseUrl),
      {
        cache: "no-store",
        signal: AbortSignal.timeout(HEALTH_CHECK_TIMEOUT_MS),
      }
    );

    return status < HTTP_STATUS.INTERNAL_SERVER_ERROR;
  } catch {
    return false;
  }
};

const updateConnection = async () => {
  const isAvailable = await isApiAvailable();
  useConnectionStore.getState().setIsOffline(!isAvailable);
  return isAvailable;
};

export function checkConnection(): Promise<boolean> {
  pendingCheck ??= updateConnection().finally(() => {
    pendingCheck = null;
  });

  return pendingCheck;
}
