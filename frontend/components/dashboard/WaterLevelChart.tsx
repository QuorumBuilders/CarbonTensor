"use client";

import { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceArea,
  ReferenceLine,
} from "recharts";
import { MOCK_OBSERVATIONS, MOCK_PLOTS } from "@/lib/mock-data";
import type { Observation } from "@/types";
import { IconCircleCheck, IconAlertTriangle, IconDroplet, IconClock } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface WaterLevelChartProps {
  selectedPlotId?: string;
  onSelectPlot?: (plotId: string) => void;
  observations?: Observation[];
}

interface ChartDataPoint {
  dateKey: string;
  dateLabel: string;
  dateFull: string;
  water_level: number | null;
  statusNote: string;
  validationStatus?: string;
  rejectionReason?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: ChartDataPoint;
    value: number | null;
  }>;
}

const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (!active || !payload || payload.length === 0) return null;
  const data = payload[0].payload;

  if (data.water_level === null || data.water_level === undefined) {
    return (
      <div className="bg-card border border-border rounded-card p-3 text-xs font-sans">
        <div className="font-medium text-foreground font-mono tabular-nums">
          {data.dateFull}
        </div>
        <div className="text-status-warning-fg font-medium mt-1">
          Data Gap (Missing In-situ Telemetry)
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-card p-3 text-xs font-sans min-w-[200px]">
      <div className="text-[11px] text-subtle font-mono tabular-nums">{data.dateFull}</div>
      <div className="text-base font-medium text-foreground font-mono tabular-nums mt-0.5">
        {data.water_level > 0 ? "+" : ""}
        {data.water_level.toFixed(1)} cm
      </div>
      <div className="text-[11px] text-muted-foreground mt-1 font-medium flex items-center gap-1.5">
        <span
          className={cn(
            "size-2 rounded-pill shrink-0",
            data.water_level > 0
              ? "bg-accent"
              : data.water_level < -40
              ? "bg-status-error-fg"
              : "bg-brand"
          )}
        />
        <span>{data.statusNote}</span>
      </div>
      {data.rejectionReason && (
        <div className="text-[10px] text-status-error-fg bg-status-error-bg rounded-control p-1.5 mt-2 border border-status-error-fg/25 leading-snug">
          {data.rejectionReason}
        </div>
      )}
    </div>
  );
};

export function WaterLevelChart({
  selectedPlotId = "plot-001",
  onSelectPlot,
  observations = MOCK_OBSERVATIONS,
}: WaterLevelChartProps) {
  const [internalPlotId, setInternalPlotId] = useState<string>(selectedPlotId);
  const activePlotId = onSelectPlot ? selectedPlotId : internalPlotId;

  const handlePlotChange = (plotId: string) => {
    if (onSelectPlot) onSelectPlot(plotId);
    else setInternalPlotId(plotId);
  };

  const chartData = useMemo(() => {
    const plotObs = observations.filter((o) => o.plot === activePlotId);
    const obsByDay = new Map<string, Observation>();
    plotObs.forEach((obs) => obsByDay.set(obs.observed_at.slice(0, 10), obs));

    const baseTime = new Date("2026-10-12T00:00:00Z").getTime();
    const dayMs = 24 * 60 * 60 * 1000;
    const points: ChartDataPoint[] = [];

    for (let i = 0; i < 30; i++) {
      const dateObj = new Date(baseTime + i * dayMs);
      const dateKey = dateObj.toISOString().slice(0, 10);
      const obs = obsByDay.get(dateKey);

      const dateLabel = dateObj.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      });
      const dateFull = dateObj.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      });

      if (obs) {
        let note = "Safe AWD Aerobic Zone";
        if (obs.water_level > 0) note = "Submerged / Flooded";
        else if (obs.water_level < -15 && obs.water_level >= -40) note = "Deep Dry-Down / Re-flood Due";
        else if (obs.water_level < -40) note = "Physical Sensor Fault";

        points.push({
          dateKey,
          dateLabel,
          dateFull,
          water_level: obs.water_level,
          statusNote: note,
          validationStatus: obs.validation_status,
          rejectionReason: obs.rejection_reason,
        });
      } else {
        points.push({
          dateKey,
          dateLabel,
          dateFull,
          water_level: null,
          statusNote: "Missing Telemetry Gap",
        });
      }
    }

    return points;
  }, [observations, activePlotId]);

  const activePlot = MOCK_PLOTS.find((p) => p.id === activePlotId) || MOCK_PLOTS[0];
  const hasExtremeAnomaly = chartData.some((d) => d.water_level !== null && d.water_level < -25);
  const yDomain: [number, number] = hasExtremeAnomaly ? [-90, 12] : [-25, 10];
  const yTicks = hasExtremeAnomaly
    ? [-85, -60, -40, -25, -15, -5, 0, 5, 10]
    : [-25, -20, -15, -10, -5, 0, 5, 10];

  const { completedCycles, safeBandDays, safeBandPct, latestWaterLevel, waterStatus } =
    useMemo(() => {
      let safeDays = 0;
      let validDays = 0;
      chartData.forEach((d) => {
        if (d.water_level !== null) {
          validDays++;
          if (d.water_level >= -15 && d.water_level <= 5) safeDays++;
        }
      });
      const safePct = validDays > 0 ? Math.round((safeDays / validDays) * 100) : 0;

      let cycles = 0;
      if (activePlotId === "plot-001") cycles = 4;
      else if (activePlotId === "plot-002") cycles = 3;
      else if (activePlotId === "plot-005") cycles = 2;

      const validPoints = chartData.filter((d) => d.water_level !== null);
      const latest = validPoints.length > 0 ? validPoints[validPoints.length - 1].water_level : 0;

      let statusKey = "COMPLIANT";
      let statusLabel = "Safe AWD";
      if (latest !== null) {
        if (latest < -40) {
          statusKey = "SENSOR_FAULT";
          statusLabel = `Fault (${latest.toFixed(1)} cm)`;
        } else if (latest < -15) {
          statusKey = "PENDING";
          statusLabel = `Re-flood Due (${latest.toFixed(1)} cm)`;
        } else if (latest > 0) {
          statusKey = "NON_COMPLIANT";
          statusLabel = `Flooded (+${latest.toFixed(1)} cm)`;
        } else {
          statusKey = "COMPLIANT";
          statusLabel = `Aerated (${latest.toFixed(1)} cm)`;
        }
      }

      return {
        completedCycles: cycles,
        safeBandDays: safeDays,
        safeBandPct: safePct,
        latestWaterLevel: latest,
        waterStatus: { statusKey, label: statusLabel },
      };
    }, [chartData, activePlotId]);

  return (
    <div className="bg-card border border-border rounded-card p-5 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-medium text-foreground tracking-tight">
              AWD Water-Level Time Series
            </h2>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-pill bg-brand-muted text-brand border border-brand/20">
              30-Day In-situ Telemetry
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {activePlot.farm} • {activePlot.rice_variety} (relative to 0 cm soil datum).
          </p>
        </div>

        <div className="flex items-center gap-1 bg-muted p-1 rounded-control border border-border overflow-x-auto">
          {MOCK_PLOTS.map((plot) => {
            const isSelected = plot.id === activePlotId;
            return (
              <button
                key={plot.id}
                type="button"
                onClick={() => handlePlotChange(plot.id)}
                className={cn(
                  "px-2.5 py-1 rounded-control text-xs font-mono font-medium transition-brand shrink-0 cursor-pointer",
                  isSelected
                    ? "bg-card text-foreground border border-border"
                    : "text-muted-foreground hover:text-foreground border border-transparent"
                )}
              >
                {plot.id}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-background border border-border rounded-control p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-control bg-brand-muted text-brand">
              {completedCycles > 0 ? (
                <IconCircleCheck size={16} stroke={1.5} />
              ) : (
                <IconAlertTriangle size={16} stroke={1.5} className="text-status-error-fg" />
              )}
            </div>
            <div>
              <div className="text-[11px] font-medium text-muted-foreground">Aerobic Dry Cycles</div>
              <div className="text-xs font-medium text-foreground mt-0.5 font-mono tabular-nums">
                {completedCycles} {completedCycles === 1 ? "Cycle" : "Cycles"} Completed
              </div>
            </div>
          </div>
          <Badge status={completedCycles > 0 ? "COMPLIANT" : "NON_COMPLIANT"} label={completedCycles > 0 ? "Compliant" : "0 Cycles"} />
        </div>

        <div className="bg-background border border-border rounded-control p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-control bg-brand-muted text-brand">
              <IconClock size={16} stroke={1.5} />
            </div>
            <div>
              <div className="text-[11px] font-medium text-muted-foreground">Safe AWD Band (-15 to +5 cm)</div>
              <div className="text-xs font-medium text-foreground mt-0.5 font-mono tabular-nums">
                {safeBandDays} / 30 Days ({safeBandPct}%)
              </div>
            </div>
          </div>
          <Badge status="ACTIVE" label="AWD Target" />
        </div>

        <div className="bg-background border border-border rounded-control p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-control bg-brand-muted text-brand">
              <IconDroplet size={16} stroke={1.5} />
            </div>
            <div>
              <div className="text-[11px] font-medium text-muted-foreground">Current Water Status</div>
              <div className="text-xs font-medium text-foreground mt-0.5 font-mono tabular-nums">
                {latestWaterLevel !== null
                  ? `${latestWaterLevel > 0 ? "+" : ""}${latestWaterLevel.toFixed(1)} cm`
                  : "No Data"}
              </div>
            </div>
          </div>
          <Badge status={waterStatus.statusKey} label={waterStatus.label} />
        </div>
      </div>

      <div className="w-full h-72 sm:h-80 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 25, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2DFEA" vertical={false} />
            <XAxis
              dataKey="dateLabel"
              tick={{ fill: "#685E8A", fontSize: 11 }}
              tickLine={{ stroke: "#E2DFEA" }}
              axisLine={{ stroke: "#E2DFEA" }}
              interval="preserveStartEnd"
              className="tabular-nums"
            />
            <YAxis
              domain={yDomain}
              ticks={yTicks}
              tick={{ fill: "#685E8A", fontSize: 11 }}
              tickLine={{ stroke: "#E2DFEA" }}
              axisLine={{ stroke: "#E2DFEA" }}
              tickFormatter={(v: number) => `${v > 0 ? "+" : ""}${v} cm`}
              className="tabular-nums"
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceArea
              y1={-15}
              y2={5}
              fill="#EAF3ED"
              fillOpacity={0.7}
              stroke="#6DAB6C"
              strokeDasharray="2 2"
              strokeOpacity={0.4}
              label={{
                value: "Safe AWD Aerobic Zone (-15cm to +5cm)",
                position: "insideTopLeft",
                fill: "#0B4D25",
                fontSize: 11,
                fontWeight: 500,
              }}
            />
            <ReferenceLine
              y={0}
              stroke="#6DAB6C"
              strokeDasharray="4 4"
              strokeWidth={1.5}
              label={{
                value: "Soil Surface 0cm",
                position: "insideTopRight",
                fill: "#0B4D25",
                fontSize: 11,
                fontWeight: 500,
              }}
            />
            <ReferenceLine
              y={-15}
              stroke="#F15A24"
              strokeDasharray="3 3"
              strokeWidth={1.5}
              label={{
                value: "Re-flood Threshold -15cm",
                position: "insideBottomRight",
                fill: "#CE4312",
                fontSize: 11,
                fontWeight: 500,
              }}
            />
            <Line
              type="monotone"
              dataKey="water_level"
              stroke="#0B4D25"
              strokeWidth={2}
              dot={{ r: 3, fill: "#0B4D25", stroke: "#FFFFFF", strokeWidth: 1 }}
              activeDot={{ r: 5, fill: "#F15A24", stroke: "#FFFFFF", strokeWidth: 2 }}
              connectNulls={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
