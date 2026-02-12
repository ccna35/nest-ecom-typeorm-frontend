import * as React from "react";
import { cn } from "../../lib/utils";

const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "text-sm font-semibold uppercase tracking-[0.18em] text-black/55",
      className,
    )}
    {...props}
  />
));

Label.displayName = "Label";

export { Label };
