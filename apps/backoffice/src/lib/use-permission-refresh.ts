import { useCurrentUser } from "@madela/api/auth/hooks/use-current-user";
import { useRouter } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

export function usePermissionRefresh() {
  const { data: user } = useCurrentUser();
  const router = useRouter();
  const previous = useRef(user?.permissions);

  useEffect(() => {
    if (previous.current !== user?.permissions) {
      previous.current = user?.permissions;
      router.invalidate();
    }
  }, [router, user?.permissions]);
}
