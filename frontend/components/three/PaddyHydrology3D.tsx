"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { IconDroplet, IconRadar } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { classifyHydrologyState } from "./hydrology-state";
import { PaddyHydrologyFallbackSvg } from "./PaddyHydrologyFallbackSvg";
import {
  useElementInViewport,
  usePrefersReducedMotion,
  useWebGLSupport,
} from "./useWebGLSupport";

const DynamicPaddyHydrologyScene = dynamic(
  () => import("./PaddyHydrologyScene").then((m) => m.PaddyHydrologyScene),
  { ssr: false }
);

export interface PaddyHydrology3DProps {
  waterLevelCm: number;
  plotId?: string;
  radarState?: "WET" | "DRY";
  interactive?: boolean;
  onDepthChange?: (depthCm: number) => void;
  className?: string;
}

export function PaddyHydrology3D({
  waterLevelCm,
  plotId = "plot-001",
  radarState,
  interactive = false,
  onDepthChange,
  className,
}: PaddyHydrology3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglSupported = useWebGLSupport();
  const reducedMotion = usePrefersReducedMotion();
  const inViewport = useElementInViewport(containerRef);
  const classification = classifyHydrologyState(waterLevelCm);

  const formattedDepth = `${waterLevelCm > 0 ? "+" : ""}${waterLevelCm.toFixed(1)} cm`;

  return (
    <div
      ref={containerRef}
      className={cn(
        "rounded-card border border-border bg-card p-4 flex flex-col gap-3",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-border">
        <div className="flex items-center gap-2 min-w-0">
          <div className="size-7 rounded-control bg-brand-muted text-brand flex items-center justify-center shrink-0">
            <IconDroplet size={15} stroke={1.5} />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-foreground truncate">
              3D AWD Hydrology Cutaway
            </div>
            <div className="text-[11px] font-mono text-subtle truncate">
              {plotId} • Pani Pipe Datum
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {reducedMotion && (
            <span className="text-[10px] font-mono text-subtle px-2 py-0.5 rounded-pill bg-muted border border-border">
              Static Mode
            </span>
          )}
          <Badge status={classification.statusKey} label={classification.label} withDot />
        </div>
      </div>

      <div className="relative h-56 w-full rounded-control overflow-hidden bg-background border border-border">
        {webglSupported ? (
          <DynamicPaddyHydrologyScene
            waterLevelCm={waterLevelCm}
            radarState={radarState}
            reducedMotion={reducedMotion}
            isActive={inViewport}
          />
        ) : (
          <PaddyHydrologyFallbackSvg
            waterLevelCm={waterLevelCm}
            classification={classification}
            radarState={radarState}
          />
        )}

        <div className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-1 rounded-control bg-card/95 border border-border text-xs font-mono tabular-nums font-medium text-foreground">
          {formattedDepth}
        </div>

        {radarState && (
          <div className="pointer-events-none absolute top-2.5 right-2.5 px-2 py-1 rounded-control bg-card/95 border border-border text-[11px] font-mono text-muted-foreground flex items-center gap-1">
            <IconRadar size={13} stroke={1.5} className="text-brand" />
            <span>SAR: {radarState}</span>
          </div>
        )}
      </div>

      <p className="text-xs font-normal text-muted-foreground leading-relaxed">
        {classification.detail}
      </p>

      {interactive && onDepthChange && (
        <div className="pt-2 border-t border-border flex flex-col gap-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
            <label htmlFor={`depth-slider-${plotId}`}>Water Table Depth (cm)</label>
            <span className="tabular-nums font-medium text-foreground">
              {formattedDepth}
            </span>
          </div>
          <input
            id={`depth-slider-${plotId}`}
            type="range"
            min={-25}
            max={10}
            step={0.5}
            value={Math.max(-25, Math.min(10, waterLevelCm))}
            onChange={(e) => onDepthChange(Number(e.target.value))}
            aria-label="Water Table Depth (cm)"
            className="w-full accent-[var(--brand)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-control"
          />
          <div className="flex items-center justify-between text-[10px] font-mono text-subtle">
            <span>-25 cm (Deep Dry)</span>
            <span className="text-brand">-15 cm AWD Target</span>
            <span>+10 cm (Flood)</span>
          </div>
        </div>
      )}
    </div>
  );
}
