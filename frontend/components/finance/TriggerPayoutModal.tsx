"use client";

import { useState } from "react";
import {
  IconBuildingCommunity,
  IconArrowRight,
  IconShieldCheck,
  IconLoader2,
  IconCircleCheck,
} from "@tabler/icons-react";
import { disburseBatchPayments } from "@/lib/api/endpoints";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface TriggerPayoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSettlementComplete?: () => void;
}

type TransitStep = "idle" | "authorizing" | "calculating" | "disbursing" | "completed";

export function TriggerPayoutModal({
  isOpen,
  onClose,
  onSettlementComplete,
}: TriggerPayoutModalProps) {
  const [step, setStep] = useState<TransitStep>("idle");
  const isProcessing = step !== "idle" && step !== "completed";

  const handleExecuteSettlement = async () => {
    setStep("authorizing");
    setTimeout(() => {
      setStep("calculating");
      setTimeout(() => {
        setStep("disbursing");
        setTimeout(async () => {
          try {
            await disburseBatchPayments();
          } catch {
            // Mock fallback handled internally
          }
          setStep("completed");
          onSettlementComplete?.();
          setTimeout(() => {
            setStep("idle");
            onClose();
          }, 700);
        }, 200);
      }, 200);
    }, 200);
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open && !isProcessing) onClose();
      }}
      title="Execute Offtaker Carbon Settlement"
      description="Simulate inbound buyer escrow clearing via Access Bank Sandbox (Simulated)."
    >
      <div className="flex flex-col gap-4 text-xs">
        <div className="p-3 rounded-control bg-background border border-border flex flex-col gap-1">
          <div className="flex items-center justify-between text-subtle">
            <span>External Offtaker</span>
            <Badge status="ACTIVE" label="Escrow Verified" />
          </div>
          <div className="flex items-center gap-2 font-medium text-foreground text-sm">
            <IconBuildingCommunity size={15} stroke={1.5} className="text-brand" />
            <span>Global Energy Transition Fund (Simulated)</span>
          </div>
          <p className="text-[11px] font-mono text-subtle">
            Escrow Ref #ESC-2026-AFR • 357 tCO₂e (est.)
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 font-mono">
          <div className="p-3 rounded-control bg-background border border-border">
            <div className="text-[11px] text-subtle">Settlement USD</div>
            <div className="text-base font-medium text-foreground tabular-nums mt-0.5">
              $10,000.00 USD
            </div>
          </div>
          <div className="p-3 rounded-control bg-background border border-border">
            <div className="text-[11px] text-subtle">NGN Equivalent</div>
            <div className="text-base font-medium text-brand tabular-nums mt-0.5">
              ₦16,000,000 (est.)
            </div>
          </div>
        </div>

        {step !== "idle" && (
          <div className="p-3 rounded-control bg-brand-muted border border-brand/25 flex flex-col gap-2">
            <div className="flex items-center gap-2 font-medium text-brand">
              {step === "completed" ? (
                <IconCircleCheck size={15} stroke={1.5} />
              ) : (
                <IconLoader2 size={15} stroke={1.5} className="animate-spin" />
              )}
              <span>
                {step === "authorizing" && "Authorizing escrow transfer..."}
                {step === "calculating" && "Calculating 70/15/15 split..."}
                {step === "disbursing" && "Disbursing to Access Bank Sandbox accounts..."}
                {step === "completed" && "Sandbox Settlement Complete"}
              </span>
            </div>
            <div className="w-full bg-card h-1.5 rounded-pill overflow-hidden border border-border">
              <div
                className="bg-brand h-full transition-all duration-base ease-brand"
                style={{
                  width:
                    step === "authorizing" ? "33%" : step === "calculating" ? "66%" : "100%",
                }}
              />
            </div>
          </div>
        )}

        <div className="p-3 rounded-control bg-background border border-border flex items-start gap-2 text-[11px] text-muted-foreground">
          <IconShieldCheck size={15} stroke={1.5} className="text-brand shrink-0 mt-0.5" />
          <span>
            Access Bank Sandbox (Simulated). No real fiat or token transfers occur.
          </span>
        </div>

        <div className="pt-3 border-t border-border flex items-center justify-end gap-2">
          <Button variant="outline" size="sm" disabled={isProcessing} onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="accent"
            size="sm"
            disabled={isProcessing || step === "completed"}
            onClick={handleExecuteSettlement}
          >
            <span>{isProcessing ? "Simulating..." : "Execute Sandbox Settlement"}</span>
            <IconArrowRight size={14} stroke={1.5} />
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
