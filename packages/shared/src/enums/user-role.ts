export const UserRole = {
  ADMIN: "ADMIN",
  FINANCE: "FINANCE",
  PRODUCTION: "PRODUCTION",
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.ADMIN]: "Administração",
  [UserRole.FINANCE]: "Financeiro",
  [UserRole.PRODUCTION]: "Produção",
};
