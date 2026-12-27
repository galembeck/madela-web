import { createContext, use } from "react";

export const SidebarContext = createContext(false);

export function useIsSidebarCollapsed() {
  return use(SidebarContext);
}
