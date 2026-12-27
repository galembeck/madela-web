import { cn } from "@madela/ui/lib/utils";
import { Dialog as DialogPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

export function Drawer(props: ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root {...props} />;
}

export function DrawerTrigger(
  props: ComponentProps<typeof DialogPrimitive.Trigger>
) {
  return <DialogPrimitive.Trigger {...props} />;
}

export function DrawerClose(
  props: ComponentProps<typeof DialogPrimitive.Close>
) {
  return <DialogPrimitive.Close {...props} />;
}

export interface DrawerContentProps
  extends ComponentProps<typeof DialogPrimitive.Content> {
  title: string;
}

export function DrawerContent({
  children,
  className,
  title,
  ...props
}: DrawerContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="bg-ink/40 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 fixed inset-0 z-50 motion-reduce:animate-none" />
      <DialogPrimitive.Content
        aria-describedby={undefined}
        className={cn(
          "bg-background data-[state=closed]:animate-out data-[state=closed]:slide-out-to-left data-[state=open]:animate-in data-[state=open]:slide-in-from-left fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] duration-200 outline-none motion-reduce:animate-none",
          className
        )}
        {...props}
      >
        <DialogPrimitive.Title className="sr-only">
          {title}
        </DialogPrimitive.Title>

        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
