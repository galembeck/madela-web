import { MEDIA_QUERIES } from "@madela/shared/constants/media-queries";
import { useMediaQuery } from "@madela/shared/hooks/use-media-query";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTrigger,
} from "@madela/ui/components/drawer/drawer";
import { SidebarTrigger } from "@madela/ui/components/sidebar/sidebar-trigger";
import { useCallback, useState } from "react";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { BrandLink } from "@/components/sidebar/brand-link";

export function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const isDesktop = useMediaQuery(MEDIA_QUERIES.desktop);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <header className="bg-secondary sticky top-0 z-40 flex h-16 shrink-0 items-center gap-2 border-b px-3.5 lg:hidden">
      <Drawer onOpenChange={setIsOpen} open={isOpen && !isDesktop}>
        <DrawerTrigger asChild>
          <SidebarTrigger label="Abrir menu" />
        </DrawerTrigger>

        <DrawerContent className="w-64" title="Menu">
          <AppSidebar
            onNavigate={close}
            trigger={
              <DrawerClose asChild>
                <SidebarTrigger label="Fechar menu" />
              </DrawerClose>
            }
          />
        </DrawerContent>
      </Drawer>

      <BrandLink className="w-9" />
    </header>
  );
}
