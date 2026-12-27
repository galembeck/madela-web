import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

export type AppToasterProps = Omit<ToasterProps, "toastOptions"> & {
  closeLabel: string;
};

export function Toaster({ closeLabel, ...props }: AppToasterProps) {
  return (
    <Sonner
      icons={{
        error: (
          <CircleAlertIcon
            aria-hidden="true"
            className="text-destructive size-4.5"
          />
        ),
        info: <InfoIcon aria-hidden="true" className="size-4.5" />,
        success: (
          <CircleCheckIcon
            aria-hidden="true"
            className="text-success size-4.5"
          />
        ),
        warning: (
          <TriangleAlertIcon
            aria-hidden="true"
            className="text-warning size-4.5"
          />
        ),
      }}
      position="top-right"
      style={
        {
          "--border-radius": "var(--radius)",
          "--normal-bg": "var(--popover)",
          "--normal-border": "var(--border)",
          "--normal-text": "var(--popover-foreground)",
          fontFamily: "inherit",
        } as CSSProperties
      }
      toastOptions={{
        classNames: {
          description: "text-muted-foreground!",
          title: "font-semibold!",
        },
        closeButtonAriaLabel: closeLabel,
      }}
      {...props}
    />
  );
}
