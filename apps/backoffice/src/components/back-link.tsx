import { createLink } from "@tanstack/react-router";
import { ArrowLeftIcon } from "lucide-react";
import type { ComponentProps } from "react";

function BackAnchor({ children, ...props }: ComponentProps<"a">) {
  return (
    <a
      {...props}
      className="text-primary focus-visible:outline-ring flex items-center gap-2 self-start rounded-md text-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <ArrowLeftIcon aria-hidden="true" className="size-4" />
      {children}
    </a>
  );
}

export const BackLink = createLink(BackAnchor);
