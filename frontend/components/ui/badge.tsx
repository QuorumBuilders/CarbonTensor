import * as React from "react";
import { cn } from "@/lib/utils";
import { getStatusTokenMeta } from "@/lib/status-tokens";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: string;
  label?: string;
  withDot?: boolean;
}

export function Badge({
  status,
  label,
  withDot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  if (status) {
    const meta = getStatusTokenMeta(status, label);
    return (
      <span
        data-tone={meta.tone}
        className={cn(
          "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-pill border text-[11px] font-mono font-medium whitespace-nowrap",
          meta.badgeClass,
          className
        )}
        {...props}
      >
        {withDot && <span className={cn("size-1.5 rounded-pill shrink-0", meta.dotClass)} />}
        <span>{children ?? meta.label}</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-pill border border-border bg-muted text-muted-foreground text-[11px] font-mono font-medium whitespace-nowrap",
        className
      )}
      {...props}
    >
      {children ?? label}
    </span>
  );
}
