import { buttonStyles } from "@madela/ui/components/button/button";
import { createLink } from "@tanstack/react-router";
import type { ComponentProps } from "react";

export type ActionAnchorProps = Omit<ComponentProps<"a">, "title"> & {
  label: string;
};

function ActionAnchor({
  children,
  className,
  label,
  ...props
}: ActionAnchorProps) {
  return (
    <a
      {...props}
      className={buttonStyles({
        className: `size-8 text-primary [&>svg]:size-4.5 ${className ?? ""}`,
        size: "icon",
        variant: "ghost",
      })}
      title={label}
    >
      {children}
      <span className="sr-only">{label}</span>
    </a>
  );
}

export const ActionLink = createLink(ActionAnchor);
