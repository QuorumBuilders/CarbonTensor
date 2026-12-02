import * as React from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "accent" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-brand-foreground border border-brand hover:bg-brand-hover active:bg-brand",
  accent:
    "bg-accent text-accent-foreground border border-accent hover:bg-accent-hover active:bg-accent",
  outline:
    "bg-card text-foreground border border-border hover:bg-muted active:bg-card",
  ghost:
    "bg-transparent text-muted-foreground border border-transparent hover:bg-muted hover:text-foreground",
  danger:
    "bg-status-error-bg text-status-error-fg border border-status-error-fg/30 hover:border-status-error-fg/60",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-9 px-4 text-sm gap-2",
  lg: "h-11 px-5 text-sm gap-2",
  icon: "size-9 p-0 justify-center",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "group inline-flex items-center justify-center rounded-control font-medium transition-brand cursor-pointer select-none whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
