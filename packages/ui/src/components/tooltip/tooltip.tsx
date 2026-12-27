import { cn } from "@madela/ui/lib/utils";
import { Tooltip as TooltipPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

export function TooltipProvider(
  props: ComponentProps<typeof TooltipPrimitive.Provider>
) {
  return <TooltipPrimitive.Provider {...props} />;
}

export function Tooltip(props: ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root {...props} />;
}

export function TooltipTrigger(
  props: ComponentProps<typeof TooltipPrimitive.Trigger>
) {
  return <TooltipPrimitive.Trigger {...props} />;
}

export function TooltipContent({
  className,
  sideOffset = 8,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        className={cn(
          "bg-ink animate-in fade-in-0 z-50 rounded-md px-3 py-2 font-sans text-[13px]/4 font-medium text-white motion-reduce:animate-none",
          className
        )}
        sideOffset={sideOffset}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}
