"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  IconChevronLeft,
  IconChevronRight,
  IconChevronUp,
  IconChevronDown,
  IconExternalLink,
  IconAlertOctagon,
  IconSatellite,
  IconFileCheck,
  IconSend,
  IconDeviceMobile,
  IconActivity,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface DemoStep {
  id: number;
  label: string;
  shortTitle: string;
  description: string;
  href: string;
}

export const DEMO_STEPS: DemoStep[] = [
  {
    id: 1,
    label: "Coop Overview",
    shortTitle: "Overview",
    description: "Inspect Kebbi GIS plot boundaries, 3D paddy hydrology cutaway, and roster.",
    href: "/dashboard",
  },
  {
    id: 2,
    label: "Sensor Stream",
    shortTitle: "Telemetry",
    description: "Transmit simulated piezometer readings oscillating through AWD cycles.",
    href: "/dashboard",
  },
  {
    id: 3,
    label: "Catch Anomaly",
    shortTitle: "Anomalies",
    description: "Detect continuous flooding on Plot 3 and out-of-range fault on Plot 4.",
    href: "/dashboard",
  },
  {
    id: 4,
    label: "Satellite Radar",
    shortTitle: "Radar",
    description: "Sentinel-1 SAR cross-check surface moisture against local piezometers.",
    href: "/verifier",
  },
  {
    id: 5,
    label: "Export Evidence",
    shortTitle: "Audit Pack",
    description: "Compile tamper-evident MRV dossier under UNFCCC AMS-III.H.",
    href: "/verifier",
  },
  {
    id: 6,
    label: "Execute Payout",
    shortTitle: "Payout",
    description: "Disburse 70% smallholder carbon dividends via Access Bank Sandbox (Simulated).",
    href: "/finance",
  },
];

export function DemoController() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMinimized, setIsMinimized] = useState(true);
  const [currentStepIndex, setCurrentStepIndex] = useState(() => {
    if (pathname.startsWith("/verifier")) return 3;
    if (pathname.startsWith("/finance")) return 5;
    return 0;
  });

  const activeStep = DEMO_STEPS[currentStepIndex];

  const triggerStepActions = useCallback(
    (stepIndex: number) => {
      if (typeof window === "undefined") return;

      if (stepIndex === 0) {
        if (pathname !== "/dashboard") router.push("/dashboard");
        setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 150);
      } else if (stepIndex === 1) {
        window.dispatchEvent(
          new CustomEvent("carbontensor:select-plot", { detail: { plotId: "plot-001" } })
        );
        setTimeout(() => {
          document.getElementById("water-chart")?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 150);
        setTimeout(() => {
          window.dispatchEvent(
            new CustomEvent("carbontensor:simulator-tick", {
              detail: { plotId: "plot-001", scenario: "dry_down" },
            })
          );
        }, 400);
      } else if (stepIndex === 2) {
        window.dispatchEvent(
          new CustomEvent("carbontensor:select-plot", { detail: { plotId: "plot-004" } })
        );
        setTimeout(() => {
          document.getElementById("water-chart")?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 150);
        setTimeout(() => {
          window.dispatchEvent(
            new CustomEvent("carbontensor:simulator-tick", {
              detail: { plotId: "plot-004", scenario: "sensor_fault" },
            })
          );
        }, 350);
      } else if (stepIndex === 3) {
        if (pathname !== "/verifier") router.push("/verifier");
        setTimeout(() => {
          document.getElementById("satellite-crosscheck")?.scrollIntoView({ behavior: "smooth", block: "center" });
          window.dispatchEvent(
            new CustomEvent("carbontensor:highlight-radar", { detail: { plotId: "plot-005" } })
          );
        }, 300);
      } else if (stepIndex === 4) {
        if (pathname !== "/verifier") router.push("/verifier");
        setTimeout(() => {
          document.getElementById("evidence-package-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
          window.dispatchEvent(new CustomEvent("carbontensor:open-evidence-preview"));
        }, 350);
      } else if (stepIndex === 5) {
        if (pathname !== "/finance") router.push("/finance");
        setTimeout(() => {
          document.getElementById("payments-ledger-table")?.scrollIntoView({ behavior: "smooth", block: "center" });
          window.dispatchEvent(new CustomEvent("carbontensor:open-payout-modal"));
        }, 350);
      }
    },
    [pathname, router]
  );

  const handleStepClick = (index: number) => {
    setCurrentStepIndex(index);
    const step = DEMO_STEPS[index];
    if (step.href !== pathname) router.push(step.href);
    triggerStepActions(index);
  };

  return (
    <aside
      aria-label="Interactive Demo Storyline"
      className="fixed bottom-16 md:bottom-4 right-4 z-40 w-[calc(100%-2rem)] max-w-xl"
    >
      <div className="bg-card border border-border rounded-card shadow-lg p-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="size-2 rounded-pill bg-accent shrink-0" />
            <IconActivity size={14} stroke={1.5} className="text-brand shrink-0" />
            <span className="text-xs font-medium text-foreground truncate">
              Demo Walkthrough
            </span>
            <span className="text-[11px] font-mono text-subtle tabular-nums shrink-0">
              {currentStepIndex + 1}/{DEMO_STEPS.length} • {activeStep.shortTitle}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {isMinimized && (
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  handleStepClick(Math.min(DEMO_STEPS.length - 1, currentStepIndex + 1))
                }
                disabled={currentStepIndex === DEMO_STEPS.length - 1}
              >
                <span>Next</span>
                <IconChevronRight size={13} stroke={1.5} />
              </Button>
            )}
            <button
              type="button"
              onClick={() => setIsMinimized(!isMinimized)}
              aria-label={isMinimized ? "Expand Demo Walkthrough" : "Minimize Demo Walkthrough"}
              className="p-1.5 rounded-control text-muted-foreground hover:text-foreground hover:bg-muted transition-brand cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {isMinimized ? (
                <IconChevronUp size={15} stroke={1.5} />
              ) : (
                <IconChevronDown size={15} stroke={1.5} />
              )}
            </button>
          </div>
        </div>

        {!isMinimized && (
          <div className="mt-3 pt-3 border-t border-border flex flex-col gap-3">
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {DEMO_STEPS.map((step, idx) => {
                const isSelected = idx === currentStepIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleStepClick(idx)}
                    className={cn(
                      "px-2 py-1.5 rounded-control text-left border transition-brand cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                      isSelected
                        ? "bg-brand-muted text-brand border-brand/30"
                        : "bg-background text-muted-foreground border-border hover:text-foreground"
                    )}
                  >
                    <div className="text-[10px] font-mono tabular-nums">0{step.id}</div>
                    <div className="text-[11px] font-medium truncate">{step.shortTitle}</div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2.5 rounded-control bg-background border border-border">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                  <span>{activeStep.label}</span>
                  <Link
                    href={activeStep.href}
                    className="text-[11px] font-mono text-brand inline-flex items-center gap-0.5 hover:underline"
                  >
                    <span>{activeStep.href}</span>
                    <IconExternalLink size={11} stroke={1.5} />
                  </Link>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{activeStep.description}</p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {activeStep.id === 3 && (
                  <Link
                    href="/verifier"
                    className="h-8 px-2.5 rounded-control text-xs font-medium bg-accent text-accent-foreground hover:bg-accent-hover inline-flex items-center gap-1 transition-brand"
                  >
                    <IconAlertOctagon size={13} stroke={1.5} />
                    <span>Audit</span>
                  </Link>
                )}
                {activeStep.id === 4 && (
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("carbontensor:highlight-radar", {
                          detail: { plotId: "plot-005" },
                        })
                      )
                    }
                  >
                    <IconSatellite size={13} stroke={1.5} />
                    <span>Radar</span>
                  </Button>
                )}
                {activeStep.id === 5 && (
                  <Button
                    size="sm"
                    variant="accent"
                    onClick={() =>
                      window.dispatchEvent(new CustomEvent("carbontensor:open-evidence-preview"))
                    }
                  >
                    <IconFileCheck size={13} stroke={1.5} />
                    <span>Evidence</span>
                  </Button>
                )}
                {activeStep.id === 6 && (
                  <>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        window.dispatchEvent(new CustomEvent("carbontensor:open-ussd"))
                      }
                    >
                      <IconDeviceMobile size={13} stroke={1.5} />
                      <span>SMS</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="accent"
                      onClick={() =>
                        window.dispatchEvent(new CustomEvent("carbontensor:open-payout-modal"))
                      }
                    >
                      <IconSend size={13} stroke={1.5} />
                      <span>Payout</span>
                    </Button>
                  </>
                )}

                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentStepIndex === 0}
                  onClick={() => handleStepClick(Math.max(0, currentStepIndex - 1))}
                  aria-label="Previous Step"
                >
                  <IconChevronLeft size={14} stroke={1.5} />
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  disabled={currentStepIndex === DEMO_STEPS.length - 1}
                  onClick={() =>
                    handleStepClick(Math.min(DEMO_STEPS.length - 1, currentStepIndex + 1))
                  }
                  aria-label="Next Step"
                >
                  <span>Next</span>
                  <IconChevronRight size={14} stroke={1.5} />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
