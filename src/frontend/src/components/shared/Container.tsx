// ─── Container Component ──────────────────────────────────────────────────────
// Centered, padded wrapper that matches the site's max-width.

import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Narrower container for text-heavy content */
  narrow?: boolean;
}

export function Container({
  narrow = false,
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        narrow ? "max-w-3xl" : "max-w-7xl",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
