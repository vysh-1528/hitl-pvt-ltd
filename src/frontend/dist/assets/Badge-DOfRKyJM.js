import { j as jsxRuntimeExports, e as cn } from "./index-el7liPCn.js";
const variantClasses = {
  default: "bg-muted text-muted-foreground",
  primary: "bg-primary/10 text-primary border border-primary/20",
  success: "bg-chart-5/20 text-chart-5 border border-chart-5/30",
  warning: "bg-chart-1/20 text-chart-1 border border-chart-1/30",
  danger: "bg-destructive/10 text-destructive border border-destructive/20",
  outline: "bg-transparent border border-border text-foreground"
};
function Badge({
  variant = "default",
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium",
        variantClasses[variant],
        className
      ),
      ...props,
      children
    }
  );
}
export {
  Badge as B
};
