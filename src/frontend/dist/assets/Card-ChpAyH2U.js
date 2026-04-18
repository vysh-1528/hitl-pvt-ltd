import { r as reactExports, j as jsxRuntimeExports, e as cn } from "./index-el7liPCn.js";
const Card = reactExports.forwardRef(
  ({
    className,
    hoverable = false,
    accented = false,
    padding = "md",
    children,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref,
        className: cn(
          "bg-card border border-border rounded-xl",
          padding === "sm" && "p-4",
          padding === "md" && "p-6",
          padding === "lg" && "p-8",
          hoverable && "hover-lift cursor-pointer",
          accented && "border-l-4 border-l-primary",
          className
        ),
        ...props,
        children
      }
    );
  }
);
Card.displayName = "Card";
const CardHeader = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: cn("mb-4", className), ...props })
);
CardHeader.displayName = "CardHeader";
const CardTitle = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "h3",
  {
    ref,
    className: cn(
      "text-lg font-semibold font-display text-foreground leading-tight",
      className
    ),
    ...props
  }
));
CardTitle.displayName = "CardTitle";
const CardDescription = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "p",
  {
    ref,
    className: cn("text-sm text-muted-foreground leading-relaxed", className),
    ...props
  }
));
CardDescription.displayName = "CardDescription";
const CardFooter = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref,
      className: cn(
        "mt-4 pt-4 border-t border-border flex items-center justify-between",
        className
      ),
      ...props
    }
  )
);
CardFooter.displayName = "CardFooter";
export {
  Card as C,
  CardTitle as a,
  CardDescription as b
};
