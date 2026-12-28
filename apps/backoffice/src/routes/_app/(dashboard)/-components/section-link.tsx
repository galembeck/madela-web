import { createLink } from "@tanstack/react-router";
import type { ComponentProps } from "react";

function SectionAnchor({ children, ...props }: ComponentProps<"a">) {
  return (
    <a
      className="text-primary focus-visible:outline-ring rounded-md text-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
      {...props}
    >
      {children}
    </a>
  );
}

export const SectionLink = createLink(SectionAnchor);
