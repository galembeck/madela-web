import { checkConnection } from "@madela/api/connection/check-connection";
import { useConnectionStore } from "@madela/api/connection/connection-store";
import { HEALTH_CHECK_INTERVAL_MS } from "@madela/api/connection/constants/health-check";
import { useQuery } from "@tanstack/react-query";

export function useConnectionMonitor() {
  const isOffline = useConnectionStore((state) => state.isOffline);

  useQuery({
    enabled: isOffline,
    networkMode: "always",
    queryFn: checkConnection,
    queryKey: ["connection"],
    refetchInterval: HEALTH_CHECK_INTERVAL_MS,
  });

  return isOffline;
}
