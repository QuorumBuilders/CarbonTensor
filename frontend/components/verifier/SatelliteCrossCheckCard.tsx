"use client";

import { useState, useEffect } from "react";
import {
  IconSatellite,
  IconBroadcast,
  IconCircleCheck,
  IconAlertTriangle,
  IconInfoCircle,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ComparisonPlotData {
  plotId: string;
  farmName: string;
  farmerName: string;
  satellitePassDate: string;
  sarObservationId: string;
  orbit: string;
  sensorDepth: number;
  sensorState: "DRY" | "WET";
  radarState: "DRY" | "WET";
  status: "AGREE" | "DISAGREE";
  confidence: number;
  backscatterDb: string;
  polarization: string;
  diagnosis: string;
}

const COMPARISON_PLOTS: ComparisonPlotData[] = [
  {
    plotId: "plot-005",
    farmName: "Argungu Rice Basin Parcel C1",
    farmerName: "Zainab Aliyu",
    satellitePassDate: "2026-10-28T06:12:00Z",
    sarObservationId: "SAR-S1A-20261028-KB05",
    orbit: "Descending Track 142",
    sensorDepth: -11.5,
    sensorState: "DRY",
    radarState: "WET",
    status: "DISAGREE",
    confidence: 87.4,
    backscatterDb: "-11.2 dB (High Specular)",
    polarization: "VV / VH Dual-Pol",
    diagnosis:
      "Contradiction detected: Ground tube logs aerated dry-down (-11.5 cm), but Sentinel-1 C-band SAR backscatter indicates standing water or saturated mud.",
  },
  {
    plotId: "plot-001",
    farmName: "Argungu Rice Basin Parcel A1",
    farmerName: "Aminu Bello",
    satellitePassDate: "2026-10-28T06:12:00Z",
    sarObservationId: "SAR-S1A-20261028-KB01",
    orbit: "Descending Track 142",
    sensorDepth: -12.0,
    sensorState: "DRY",
    radarState: "DRY",
    status: "AGREE",
    confidence: 92.1,
    backscatterDb: "-17.8 dB (Rough Diffuse)",
    polarization: "VV / VH Dual-Pol",
    diagnosis:
      "Full concordance: Ground sensor confirms aerobic drying (-12.0 cm) and Sentinel-1 SAR diffuse volume backscatter confirms drained soil surface.",
  },
];

export function SatelliteCrossCheckCard() {
  const [activePlotIndex, setActivePlotIndex] = useState(0);
  const [isHighlighted, setIsHighlighted] = useState(false);
  const activePlot = COMPARISON_PLOTS[activePlotIndex];

  useEffect(() => {
    const handleHighlight = () => {
      setIsHighlighted(true);
      setTimeout(() => setIsHighlighted(false), 3000);
    };
    window.addEventListener("carbontensor:highlight-radar", handleHighlight);
    return () => {
      window.removeEventListener("carbontensor:highlight-radar", handleHighlight);
    };
  }, []);

  return (
    <div
      id="satellite-crosscheck"
      className={cn(
        "bg-card border rounded-card p-5 sm:p-6 flex flex-col gap-5 transition-brand",
        isHighlighted ? "border-accent" : "border-border"
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="p-1.5 rounded-control bg-accent-muted text-accent">
              <IconSatellite size={16} stroke={1.5} />
            </div>
            <h2 className="text-base font-medium text-foreground tracking-tight">
              Sentinel-1 Radar Cross-Check (Sample)
            </h2>
            <Badge status="SUBMITTED_TO_REGISTRY" label="Copernicus SAR" />
          </div>
          <p className="text-xs text-muted-foreground max-w-3xl">
            Synthetic Aperture Radar backscatter compared against in-situ piezometer aeration telemetry as an independent secondary check.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-muted p-1 rounded-control border border-border shrink-0">
          {COMPARISON_PLOTS.map((plot, idx) => {
            const isSelected = idx === activePlotIndex;
            return (
              <button
                key={plot.plotId}
                type="button"
                onClick={() => setActivePlotIndex(idx)}
                className={cn(
                  "px-3 py-1.5 rounded-control text-xs font-mono font-medium transition-brand cursor-pointer",
                  isSelected
                    ? "bg-card text-foreground border border-border"
                    : "text-muted-foreground hover:text-foreground border border-transparent"
                )}
              >
                {plot.plotId}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-control border border-border bg-background p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between pb-2 border-b border-border">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground">
              <IconBroadcast size={15} stroke={1.5} className="text-brand" />
              <span>In-Situ Piezometer</span>
            </span>
            <Badge status={activePlot.sensorState === "DRY" ? "COMPLIANT" : "NON_COMPLIANT"} label={`Sensor: ${activePlot.sensorState}`} />
          </div>
          <div className="flex items-baseline justify-between font-mono">
            <span className="text-xl font-medium text-foreground tabular-nums">
              {activePlot.sensorDepth.toFixed(1)} cm
            </span>
            <span className="text-xs text-subtle">{activePlot.farmerName}</span>
          </div>
        </div>

        <div className="rounded-control border border-border bg-background p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between pb-2 border-b border-border">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground">
              <IconSatellite size={15} stroke={1.5} className="text-accent" />
              <span>Sentinel-1 SAR Pass ({activePlot.orbit})</span>
            </span>
            <Badge status={activePlot.status} label={`Radar: ${activePlot.radarState}`} />
          </div>
          <div className="flex items-baseline justify-between font-mono">
            <span className="text-sm font-medium text-foreground tabular-nums">
              {activePlot.backscatterDb}
            </span>
            <span className="text-xs text-subtle tabular-nums">
              {activePlot.confidence.toFixed(1)}% conf.
            </span>
          </div>
        </div>
      </div>

      <div className="p-3.5 rounded-control bg-background border border-border flex items-start gap-2.5 text-xs">
        {activePlot.status === "AGREE" ? (
          <IconCircleCheck size={16} stroke={1.5} className="text-brand shrink-0 mt-0.5" />
        ) : (
          <IconAlertTriangle size={16} stroke={1.5} className="text-status-warning-fg shrink-0 mt-0.5" />
        )}
        <div className="flex flex-col gap-1">
          <div className="font-medium text-foreground">
            {activePlot.farmName} ({activePlot.sarObservationId})
          </div>
          <p className="text-muted-foreground leading-relaxed">{activePlot.diagnosis}</p>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-subtle pt-1 border-t border-border">
        <span className="inline-flex items-center gap-1">
          <IconInfoCircle size={13} stroke={1.5} />
          <span>{activePlot.polarization} • Sample remote-sensing check</span>
        </span>
        <span className="tabular-nums">{activePlot.satellitePassDate.slice(0, 10)}</span>
      </div>
    </div>
  );
}
