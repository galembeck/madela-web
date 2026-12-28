import { useCurrentUser } from "@madela/api/auth/hooks/use-current-user";
import { hasPermission } from "@madela/shared/utils/has-permission";
import type { ReactNode } from "react";

export interface PermissionGateProps {
  children: ReactNode;
  permission: string;
}

export function PermissionGate({ children, permission }: PermissionGateProps) {
  const { data: user } = useCurrentUser();

  return hasPermission(user?.permissions ?? [], permission) ? children : null;
}
