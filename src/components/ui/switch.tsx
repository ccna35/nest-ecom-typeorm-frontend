import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "../../lib/utils";

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitive.Root
    ref={ref}
    className={cn(
      "inline-flex h-7 w-12 cursor-pointer items-center rounded-full border border-black/10 bg-black/10 transition data-[state=checked]:bg-ink",
      className,
    )}
    {...props}
  >
    <SwitchPrimitive.Thumb
      className={
        "block h-5 w-5 translate-x-1 rounded-full bg-white shadow-sm transition data-[state=checked]:translate-x-6"
      }
    />
  </SwitchPrimitive.Root>
));

Switch.displayName = "Switch";

export { Switch };
