import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../lib/utils";

type ButtonVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive";

type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantStyles: Record<ButtonVariant, string> = {
  default:
    "bg-ink text-white hover:bg-ink/90 shadow-sm shadow-black/10 focus-visible:ring-2 focus-visible:ring-accent",
  secondary:
    "bg-fog text-ink hover:bg-fog/80 border border-black/5 focus-visible:ring-2 focus-visible:ring-accent",
  outline:
    "border border-black/10 text-ink hover:bg-fog/70 focus-visible:ring-2 focus-visible:ring-accent",
  ghost:
    "text-ink hover:bg-fog/70 focus-visible:ring-2 focus-visible:ring-accent",
  destructive:
    "bg-red-500 text-white hover:bg-red-500/90 focus-visible:ring-2 focus-visible:ring-red-400",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-6 text-base",
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition focus:outline-none disabled:cursor-not-allowed disabled:opacity-60",
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { Button };
