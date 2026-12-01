"use client";

import { useState, useEffect } from "react";
import {
  IconX,
  IconDeviceMobile,
  IconMessage,
  IconHash,
  IconWifi,
  IconBattery,
  IconCircleCheck,
  IconInfoCircle,
  IconPhoneCall,
  IconPhoneOff,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface UssdMockModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: "sms" | "ussd";
}

export function UssdMockModal({
  isOpen,
  onClose,
  defaultTab = "sms",
}: UssdMockModalProps) {
  const [selectedTab, setSelectedTab] = useState<"sms" | "ussd" | null>(null);
  const [ussdSelection, setUssdSelection] = useState<number | null>(null);
  const [ussdInput, setUssdInput] = useState<string>("");

  const activeTab = selectedTab ?? defaultTab;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleKeyPress = (num: string) => {
    if (activeTab === "ussd") {
      if (num === "0") {
        setUssdSelection(null);
        setUssdInput("");
      } else if (num === "1" || num === "2" || num === "3") {
        setUssdSelection(parseInt(num, 10));
        setUssdInput(num);
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ussd-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/60 overflow-y-auto"
    >
      <div className="relative w-full max-w-xl bg-card rounded-card border border-border shadow-xl overflow-hidden my-6">
        <div className="bg-brand text-brand-foreground px-5 py-4 flex items-center justify-between border-b border-border">
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-control bg-brand-hover flex items-center justify-center shrink-0">
              <IconDeviceMobile size={17} stroke={1.5} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 id="ussd-modal-title" className="text-sm font-medium tracking-tight">
                  Farmer Notification Interface
                </h2>
                <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-pill bg-accent text-accent-foreground">
                  Roadmap Feature-Phone Alert (Mock)
                </span>
              </div>
              <p className="text-[11px] text-brand-muted">
                Smallholder Rice Farmer In-Field Advisory &amp; Payout Channel
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-control text-brand-muted hover:text-brand-foreground transition-brand cursor-pointer"
            aria-label="Close dialog"
          >
            <IconX size={18} stroke={1.5} />
          </button>
        </div>

        <div className="bg-brand-muted/50 border-b border-border p-3.5 flex items-start gap-2.5">
          <IconInfoCircle size={16} stroke={1.5} className="text-brand shrink-0 mt-0.5" />
          <p className="text-xs text-foreground leading-relaxed">
            Smallholder farmers in Northern Nigeria receive drying schedules and Access Bank Sandbox (Simulated) dividend alerts over basic feature phones via SMS and USSD (*384*22#).
          </p>
        </div>

        <div className="px-5 pt-3 flex items-center gap-2 border-b border-border bg-background">
          <button
            type="button"
            onClick={() => {
              setSelectedTab("sms");
              setUssdSelection(null);
            }}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2 text-xs font-medium border-b-2 transition-brand cursor-pointer",
              activeTab === "sms"
                ? "border-accent text-accent bg-card rounded-t-control"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            <IconMessage size={14} stroke={1.5} />
            <span>Incoming SMS</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedTab("ussd")}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2 text-xs font-medium border-b-2 transition-brand cursor-pointer",
              activeTab === "ussd"
                ? "border-accent text-accent bg-card rounded-t-control"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            <IconHash size={14} stroke={1.5} />
            <span>Interactive USSD (*384*22#)</span>
          </button>
        </div>

        <div className="p-6 bg-muted flex justify-center items-center">
          <div className="relative w-72 bg-foreground border-4 border-muted-foreground/30 rounded-card p-3.5 flex flex-col items-center">
            <div className="w-full bg-card/10 p-2 rounded-control border border-border/30 mb-3">
              <div className="bg-brand-muted text-foreground px-2 py-0.5 rounded-t font-mono text-[9px] flex items-center justify-between border-b border-border">
                <span className="inline-flex items-center gap-1">
                  <IconWifi size={10} stroke={1.5} />
                  MTN-NG
                </span>
                <span className="font-medium tabular-nums">09:14 AM</span>
                <IconBattery size={11} stroke={1.5} />
              </div>

              <div className="bg-brand-muted/90 text-foreground p-2.5 rounded-b min-h-[175px] font-mono text-[11px] leading-snug select-none flex flex-col justify-between">
                {activeTab === "sms" ? (
                  <div className="flex flex-col gap-1">
                    <div className="text-[10px] font-medium pb-1 border-b border-border flex items-center justify-between">
                      <span>SMS (1 New)</span>
                      <span className="text-[9px]">11-Nov</span>
                    </div>
                    <div className="font-medium text-brand">[ ACCESS BANK SANDBOX ]</div>
                    <div className="tabular-nums text-[10px]">Acct: •••• 4821</div>
                    <div className="tabular-nums font-medium">CR: NGN 45,000.00 (est.)</div>
                    <div className="text-[10px]">Desc: AWD Dividend / Plot-001 (Usman Bello)</div>
                    <div className="tabular-nums text-[10px]">Bal: NGN 68,450.00</div>
                    <div className="text-[9.5px] pt-1 border-t border-border">
                      4 dry cycles verified. Avoided tCO₂e (est.) bonus settled.
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col justify-between h-full">
                    {ussdSelection === null ? (
                      <div className="flex flex-col gap-1">
                        <div className="text-[10px] font-medium pb-1 border-b border-border">
                          CarbonTensor *384*22#
                        </div>
                        <div className="text-[10.5px]">1. Check AWD Status</div>
                        <div className="text-[10.5px]">2. Accrued Carbon Bal</div>
                        <div className="text-[10.5px]">3. Request Field Agent</div>
                        <div className="mt-2 pt-1 border-t border-border text-[9.5px]">
                          Press 1, 2, or 3 on keypad
                        </div>
                      </div>
                    ) : ussdSelection === 1 ? (
                      <div className="flex flex-col gap-0.5 text-[10px]">
                        <div className="font-medium pb-1 border-b border-border">[Plot 001 Telemetry]</div>
                        <div>Water: -12.4 cm (Safe)</div>
                        <div>Dry Phase: 5 days</div>
                        <div>Next flood: In 48h</div>
                        <div className="font-medium text-brand pt-1">Status: COMPLIANT</div>
                        <div className="mt-2 text-[9px] border-t border-border pt-1">Press 0 for Menu</div>
                      </div>
                    ) : ussdSelection === 2 ? (
                      <div className="flex flex-col gap-0.5 text-[10px]">
                        <div className="font-medium pb-1 border-b border-border">[Carbon Balance]</div>
                        <div>Avoided: 12.8 tCO₂e (est.)</div>
                        <div className="font-medium">Bonus: ₦45,000.00</div>
                        <div>Status: Simulated Settled</div>
                        <div className="mt-2 text-[9px] border-t border-border pt-1">Press 0 for Menu</div>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-0.5 text-[10px]">
                        <div className="font-medium pb-1 border-b border-border">[Field Agent Request]</div>
                        <div>Agent: Ibrahim Danladi</div>
                        <div>Cluster: Argungu South</div>
                        <div>Scheduled: Tomorrow 10am</div>
                        <div className="mt-2 text-[9px] border-t border-border pt-1">Press 0 for Menu</div>
                      </div>
                    )}
                    {ussdInput && (
                      <div className="text-[9px] text-right font-medium">Input: {ussdInput}</div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="w-full grid grid-cols-2 gap-2 mb-2 px-1">
              <button
                type="button"
                onClick={() => setSelectedTab("ussd")}
                className="h-7 bg-brand text-brand-foreground rounded-control flex items-center justify-center cursor-pointer"
                title="Dial USSD"
              >
                <IconPhoneCall size={14} stroke={1.5} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setUssdSelection(null);
                  setUssdInput("");
                }}
                className="h-7 bg-status-error-bg text-status-error-fg rounded-control flex items-center justify-center cursor-pointer"
                title="End Session"
              >
                <IconPhoneOff size={14} stroke={1.5} />
              </button>
            </div>

            <div className="w-full grid grid-cols-3 gap-1 px-1">
              {[
                { label: "1", sub: "" },
                { label: "2", sub: "abc" },
                { label: "3", sub: "def" },
                { label: "4", sub: "ghi" },
                { label: "5", sub: "jkl" },
                { label: "6", sub: "mno" },
                { label: "7", sub: "pqrs" },
                { label: "8", sub: "tuv" },
                { label: "9", sub: "wxyz" },
                { label: "*", sub: "" },
                { label: "0", sub: "+" },
                { label: "#", sub: "" },
              ].map((k) => (
                <button
                  key={k.label}
                  type="button"
                  onClick={() => handleKeyPress(k.label)}
                  className="h-7 bg-card/15 hover:bg-card/25 text-card rounded-control text-[11px] font-mono font-medium flex flex-col items-center justify-center border border-border/20 leading-none cursor-pointer"
                >
                  <span>{k.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 bg-card border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1.5 text-muted-foreground text-[11px]">
            <IconCircleCheck size={15} stroke={1.5} className="text-brand" />
            <span>Last-mile parity without requiring smartphones in rural paddies.</span>
          </div>
          <Button variant="primary" size="sm" onClick={onClose}>
            Close Notification View
          </Button>
        </div>
      </div>
    </div>
  );
}
