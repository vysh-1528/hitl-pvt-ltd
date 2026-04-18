// ─── Button Component ─────────────────────────────────────────────────────────
// Extends shadcn Button with HITL brand variants.

import { Button as ShadButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type VariantProps, cva } from "class-variance-authority";
import { type ButtonHTMLAttributes, forwardRef } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-smooth focus-ring disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "gradient-primary text-white shadow-md hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0",
        secondary:
          "bg-secondary text-secondary-foreground border border-border hover:bg-muted hover:-translate-y-0.5",
        outline:
          "bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground hover:-translate-y-0.5",
        ghost: "bg-transparent text-foreground hover:bg-muted",
        hero: "gradient-primary text-white text-lg px-8 py-4 rounded-xl shadow-elevated hover:-translate-y-1 hover:shadow-xl active:translate-y-0 font-bold",
        "hero-outline":
          "bg-white/10 backdrop-blur-sm border-2 border-white/60 text-white text-lg px-8 py-4 rounded-xl hover:bg-white/20 hover:-translate-y-0.5 font-semibold",
        destructive:
          "bg-destructive text-destructive-foreground hover:opacity-90",
      },
      size: {
        sm: "text-sm px-3 py-1.5",
        md: "text-sm px-4 py-2",
        lg: "text-base px-6 py-3",
        xl: "text-lg px-8 py-4",
        icon: "p-2",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    if (asChild) {
      return (
        <ShadButton
          ref={ref}
          asChild
          className={cn(buttonVariants({ variant, size }), className)}
          {...(props as Parameters<typeof ShadButton>[0])}
        />
      );
    }
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
