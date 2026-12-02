"use client";

import Link from "next/link";
import type { PlotEnriched } from "@/lib/plot-utils";
import {
  IconBroadcast,
  IconSatellite,
  IconCoins,
  IconArrowRight,
  IconBattery,
  IconWifi,
  IconClock,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { AnimatedNumber } from "@/components/motion/MotionPrimitives";

interface PlotSpotlightCardProps {
  plot: PlotEnriched;
}

export function PlotSpotlightCard({ plot }: PlotSpotlightCardProps) {
  const estimatedAvoidedMethane = Number((plot.calculated_area * 5.2).toFixed(1));
  const estimatedDividendNgn = Math.round(plot.calculated_area * 78000);

  // Map [-25, +10] cm to [0%, 100%]
  const clamped = Math.max(-25, Math.min(10, plot.currentWaterLevel));
  const fillPct = Math.round(((clamped + 25) / 35) * 100);

  return (
    <div className="bg-card border border-border rounded-card p-5 flex flex-col justify-between gap-4 transition-brand">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-2 pb-3 border-b border-border">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="size-8 rounded-control bg-brand-muted border border-brand/25 flex items-center justify-center text-brand font-mono font-medium text-xs shrink-0">
              {plot.id.split("-")[1] || "01"}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-mono font-medium text-sm text-foreground">
                  {plot.id.toUpperCase()}
                </span>
                <span className="text-xs text-muted-foreground truncate">
                  • {plot.rice_variety}
                </span>
              </div>
              <p className="text-xs font-medium text-brand truncate">{plot.farmerName}</p>
            </div>
          </div>

          <Badge status={plot.complianceStatus} withDot />
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-foreground inline-flex items-center gap-1.5">
              <IconBroadcast size={14} stroke={1.5} className="text-brand" />
              <span>In-Situ Piezometer Reading</span>
            </span>
            <span className="text-[11px] font-mono text-subtle inline-flex items-center gap-1">
              <IconClock size={12} stroke={1.5} />
              <span>12m ago</span>
            </span>
          </div>

          <div className="bg-background rounded-control p-3 border border-border flex items-center justify-between gap-3">
            <div>
              <div className="text-2xl font-medium font-mono tabular-nums text-foreground">
                <AnimatedNumber
                  value={plot.currentWaterLevel}
                  decimals={1}
                  signed
                />{" "}
                <span className="text-sm font-normal text-muted-foreground">cm</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{plot.waterStatusText}</p>
            </div>

            <div className="text-right text-[11px] flex flex-col gap-1 text-subtle font-mono tabular-nums">
              <span className="inline-flex items-center justify-end gap-1">
                <IconBattery size={13} stroke={1.5} className="text-brand" />
                94%
              </span>
              <span className="inline-flex items-center justify-end gap-1">
                <IconWifi size={13} stroke={1.5} className="text-brand" />
                -68 dBm
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-[10px] text-subtle font-mono">
              <span>-15 cm AWD</span>
              <span>0 cm Datum</span>
              <span>+5 cm Flood</span>
            </div>
            <div className="h-2 w-full rounded-pill bg-muted border border-border overflow-hidden">
              <div
                className="h-full bg-brand transition-all duration-base ease-brand"
                style={{ width: `${fillPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-border flex flex-col gap-2.5 text-xs">
        <div className="flex items-center justify-between font-mono">
          <span className="text-muted-foreground">Avoided Methane:</span>
          <AnimatedNumber
            value={estimatedAvoidedMethane}
            decimals={1}
            suffix=" tCO₂e (est.)"
            className="font-medium text-foreground"
          />
        </div>
        <div className="flex items-center justify-between font-mono">
          <span className="text-muted-foreground inline-flex items-center gap-1">
            <IconCoins size={13} stroke={1.5} className="text-accent" />
            <span>Est. Farmer Share (70%):</span>
          </span>
          <AnimatedNumber
            value={estimatedDividendNgn}
            decimals={0}
            localeString
            prefix="₦"
            className="font-medium text-foreground"
          />
        </div>

        <Link
          href="/verifier"
          className="mt-1 h-9 px-3 rounded-control border border-border bg-background hover:bg-muted text-xs font-medium text-foreground inline-flex items-center justify-between transition-brand group"
        >
          <span className="inline-flex items-center gap-1.5">
            <IconSatellite size={14} stroke={1.5} className="text-brand" />
            <span>Sentinel-1 Radar Cross-Check (Sample)</span>
          </span>
          <IconArrowRight
            size={14}
            stroke={1.5}
            className="text-muted-foreground group-hover:translate-x-0.5 transition-transform duration-fast"
          />
        </Link>
      </div>
    </div>
  );
}
