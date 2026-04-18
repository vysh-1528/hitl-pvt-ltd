// ─── SectionTitle Component ───────────────────────────────────────────────────
// Consistent heading block for every page section.

import { cn } from "@/lib/utils";

interface SectionTitleProps {
  /** Gradient-text eyebrow label above the heading */
  eyebrow?: string;
  /** Main heading text */
  title: string;
  /** Optional highlighted portion at the end of the title */
  titleHighlight?: string;
  /** Supporting paragraph */
  description?: string;
  /** Text alignment */
  align?: "left" | "center";
  className?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  titleHighlight,
  description,
  align = "center",
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        align === "left" && "text-left",
        className,
      )}
    >
      {eyebrow && (
        <p className="gradient-text text-sm font-semibold uppercase tracking-widest mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground leading-tight">
        {title}
        {titleHighlight && (
          <span className="gradient-text"> {titleHighlight}</span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
