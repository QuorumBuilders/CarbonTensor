"use client";

import * as React from "react";
import { useEffect } from "react";
import { IconX } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

interface ModalBaseProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
}: ModalBaseProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/55 backdrop-blur-[1px] animate-dialog-backdrop"
      onClick={() => onOpenChange(false)}
    >
      <div
        className={cn(
          "w-full max-w-lg rounded-card border border-border bg-card p-6 text-foreground shadow-xl animate-dialog-panel",
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-border">
          <div className="space-y-1">
            <h2 id="dialog-title" className="text-lg font-medium text-foreground">
              {title}
            </h2>
            {description && (
              <p className="text-sm font-normal text-muted-foreground">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close dialog"
            className="p-1.5 rounded-control text-muted-foreground hover:text-foreground hover:bg-muted transition-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <IconX size={16} stroke={1.5} />
          </button>
        </div>
        <div className="pt-4">{children}</div>
      </div>
    </div>
  );
}

interface AlertDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "accent" | "danger" | "primary";
  isBusy?: boolean;
  onConfirm: () => void;
  children?: React.ReactNode;
}

export function AlertDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "accent",
  isBusy = false,
  onConfirm,
  children,
}: AlertDialogProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isBusy) onOpenChange(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, isBusy, onOpenChange]);

  if (!open) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-desc"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/60 backdrop-blur-[1px] animate-dialog-backdrop"
    >
      <div className="w-full max-w-md rounded-card border border-border bg-card p-6 text-foreground shadow-xl flex flex-col gap-4 animate-dialog-panel">
        <div className="space-y-1.5">
          <h2 id="alert-dialog-title" className="text-lg font-medium text-foreground">
            {title}
          </h2>
          <p id="alert-dialog-desc" className="text-sm font-normal text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
        {children}
        <div className="pt-3 border-t border-border flex items-center justify-end gap-2.5">
          <Button
            variant="outline"
            size="sm"
            disabled={isBusy}
            onClick={() => onOpenChange(false)}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={variant}
            size="sm"
            disabled={isBusy}
            onClick={onConfirm}
          >
            {isBusy ? "Processing..." : confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
