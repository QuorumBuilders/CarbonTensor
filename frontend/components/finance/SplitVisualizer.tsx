"use client";

import { useState } from "react";
import { IconUsers, IconBuildingCommunity, IconShieldCheck, IconChartPie } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { AnimatedNumber, ScaleBar } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

interface SplitVisualizerProps {
  totalUsd?: number;
  totalNgn?: number;
  isTriggered?: boolean;
}

export function SplitVisualizer({
  totalUsd = 10000,
  totalNgn = 16000000,
}: SplitVisualizerProps) {
  const [activeSegment, setActiveSegment] = useState<"all" | "farmer" | "coop" | "platform">("all");

  const farmerUsd = totalUsd * 0.7;
  const farmerNgn = totalNgn * 0.7;
  const coopUsd = totalUsd * 0.15;
  const coopNgn = totalNgn * 0.15;
  const platformUsd = totalUsd * 0.15;
  const platformNgn = totalNgn * 0.15;

  return (
    <div className="bg-card border border-border rounded-card p-5 sm:p-6 flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-control bg-brand-muted text-brand">
            <IconChartPie size={16} stroke={1.5} />
          </div>
          <div>
            <h2 className="text-base font-medium text-foreground tracking-tight">
              Carbon Revenue Allocation Model (70 / 15 / 15 Split)
            </h2>
            <p className="text-xs text-muted-foreground">
              Programmatic revenue split across verified smallholder, cooperative, and MRV tiers.
            </p>
          </div>
        </div>
        <Badge status="SANDBOX_NOTICE" label="Proposed Allocation (est.)" />
      </div>

      <ScaleBar className="h-11 w-full bg-background rounded-control overflow-hidden p-1 border border-border flex gap-1">
        <div
          onMouseEnter={() => setActiveSegment("farmer")}
          onMouseLeave={() => setActiveSegment("all")}
          style={{ width: "70%" }}
          className={cn(
            "h-full rounded-control bg-brand text-brand-foreground flex items-center justify-between px-3 cursor-pointer select-none transition-brand",
            activeSegment !== "all" && activeSegment !== "farmer" && "opacity-55"
          )}
        >
          <span className="text-xs font-medium truncate inline-flex items-center gap-1.5">
            <IconUsers size={14} stroke={1.5} />
            <span>Smallholder Farmers</span>
          </span>
          <span className="font-mono text-xs font-medium tabular-nums">70%</span>
        </div>

        <div
          onMouseEnter={() => setActiveSegment("coop")}
          onMouseLeave={() => setActiveSegment("all")}
          style={{ width: "15%" }}
          className={cn(
            "h-full rounded-control bg-brand-hover text-brand-foreground flex items-center justify-between px-2 cursor-pointer select-none transition-brand",
            activeSegment !== "all" && activeSegment !== "coop" && "opacity-55"
          )}
        >
          <span className="text-xs font-medium truncate inline-flex items-center gap-1">
            <IconBuildingCommunity size={13} stroke={1.5} />
            <span className="hidden md:inline">Coop</span>
          </span>
          <span className="font-mono text-xs font-medium tabular-nums">15%</span>
        </div>

        <div
          onMouseEnter={() => setActiveSegment("platform")}
          onMouseLeave={() => setActiveSegment("all")}
          style={{ width: "15%" }}
          className={cn(
            "h-full rounded-control bg-brand-muted text-brand border border-brand/25 flex items-center justify-between px-2 cursor-pointer select-none transition-brand",
            activeSegment !== "all" && activeSegment !== "platform" && "opacity-55"
          )}
        >
          <span className="text-xs font-medium truncate inline-flex items-center gap-1">
            <IconShieldCheck size={13} stroke={1.5} />
            <span className="hidden md:inline">MRV</span>
          </span>
          <span className="font-mono text-xs font-medium tabular-nums">15%</span>
        </div>
      </ScaleBar>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
        <div className="p-3.5 rounded-control bg-background border border-border flex flex-col gap-1 transition-brand hover:border-brand/40">
          <span className="text-muted-foreground">70% Smallholder Pool</span>
          <AnimatedNumber
            value={farmerUsd}
            decimals={0}
            localeString
            prefix="$"
            suffix=" USD"
            className="text-base font-medium text-foreground"
          />
          <AnimatedNumber
            value={farmerNgn}
            decimals={0}
            localeString
            prefix="≈ ₦"
            suffix=" (est.)"
            className="text-[11px] text-subtle"
          />
        </div>
        <div className="p-3.5 rounded-control bg-background border border-border flex flex-col gap-1 transition-brand hover:border-brand/40">
          <span className="text-muted-foreground">15% Cooperative Fund</span>
          <AnimatedNumber
            value={coopUsd}
            decimals={0}
            localeString
            prefix="$"
            suffix=" USD"
            className="text-base font-medium text-foreground"
          />
          <AnimatedNumber
            value={coopNgn}
            decimals={0}
            localeString
            prefix="≈ ₦"
            suffix=" (est.)"
            className="text-[11px] text-subtle"
          />
        </div>
        <div className="p-3.5 rounded-control bg-background border border-border flex flex-col gap-1 transition-brand hover:border-brand/40">
          <span className="text-muted-foreground">15% MRV Platform</span>
          <AnimatedNumber
            value={platformUsd}
            decimals={0}
            localeString
            prefix="$"
            suffix=" USD"
            className="text-base font-medium text-foreground"
          />
          <AnimatedNumber
            value={platformNgn}
            decimals={0}
            localeString
            prefix="≈ ₦"
            suffix=" (est.)"
            className="text-[11px] text-subtle"
          />
        </div>
      </div>
    </div>
  );
}
