// ─── Badge Component ──────────────────────────────────────────────────────────
// Semantic badge with HITL brand color variants.

import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type BadgeVariant =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "outline";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-muted text-muted-foreground",
  primary: "bg-primary/10 text-primary border border-primary/20",
  success: "bg-chart-5/20 text-chart-5 border border-chart-5/30",
  warning: "bg-chart-1/20 text-chart-1 border border-chart-1/30",
  danger: "bg-destructive/10 text-destructive border border-destructive/20",
  outline: "bg-transparent border border-border text-foreground",
};

export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
