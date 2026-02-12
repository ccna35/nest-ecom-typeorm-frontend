import * as React from "react";
import { cn } from "../../lib/utils";

type BadgeProps = React.HTMLAttributes<HTMLDivElement> & {
  tone?: "neutral" | "accent";
};

const Badge = ({ className, tone = "neutral", ...props }: BadgeProps) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
      tone === "accent" ? "bg-accent/20 text-ink" : "bg-fog text-ink/70",
      className,
    )}
    {...props}
  />
);

export { Badge };
