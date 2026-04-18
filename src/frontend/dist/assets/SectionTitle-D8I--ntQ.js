import { j as jsxRuntimeExports, e as cn } from "./index-el7liPCn.js";
function SectionTitle({
  eyebrow,
  title,
  titleHighlight,
  description,
  align = "center",
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "mb-12",
        align === "center" && "text-center",
        align === "left" && "text-left",
        className
      ),
      children: [
        eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "gradient-text text-sm font-semibold uppercase tracking-widest mb-3", children: eyebrow }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-3xl md:text-4xl font-bold font-display text-foreground leading-tight", children: [
          title,
          titleHighlight && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "gradient-text", children: [
            " ",
            titleHighlight
          ] })
        ] }),
        description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed", children: description })
      ]
    }
  );
}
export {
  SectionTitle as S
};
