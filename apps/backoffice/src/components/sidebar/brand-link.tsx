import { cn } from "@madela/ui/lib/utils";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/logos/logo-brown.png";

export interface BrandLinkProps {
  className?: string;
  onNavigate?: () => void;
}

export function BrandLink({ className, onNavigate }: BrandLinkProps) {
  return (
    <Link
      className={cn(
        "focus-visible:outline-ring relative block aspect-[83/110] shrink-0 overflow-hidden rounded-md focus-visible:outline-2 focus-visible:outline-offset-2",
        className
      )}
      onClick={onNavigate}
      to="/"
    >
      <img
        alt="Mádela"
        className="absolute top-[-10%] left-[-25.3%] w-[159%] max-w-none"
        height={500}
        src={logo}
        width={500}
      />
    </Link>
  );
}
