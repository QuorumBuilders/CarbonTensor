"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { api, type SensorObservationPayload } from "@/lib/api/endpoints";
import type { Observation } from "@/types";
import {
  IconBroadcast,
  IconPlayerPlay,
  IconPlayerPause,
  IconSend,
  IconDroplet,
  IconArrowDownRight,
  IconAlertOctagon,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type SimulationScenario = "dry_down" | "re_flood" | "sensor_fault";

interface SensorSimulatorBarProps {
  activePlotId?: string;
  onObservationCreated?: (observation: Observation) => void;
}

const PLOT_SENSOR_MAP: Record<string, { serial: string; cycle: string; baseWater: number }> = {
  "plot-001": { serial: "SN-AWD-001", cycle: "cycle-001", baseWater: -10.5 },
  "plot-002": { serial: "SN-AWD-002", cycle: "cycle-002", baseWater: -9.0 },
  "plot-003": { serial: "SN-AWD-003", cycle: "cycle-003", baseWater: 4.8 },
  "plot-004": { serial: "SN-AWD-004", cycle: "cycle-004", baseWater: -82.0 },
  "plot-005": { serial: "SN-AWD-005", cycle: "cycle-005", baseWater: -11.5 },
};

export function SensorSimulatorBar({
  activePlotId = "plot-001",
  onObservationCreated,
}: SensorSimulatorBarProps) {
  const [scenario, setScenario] = useState<SimulationScenario>("dry_down");
  const [isStreaming, setIsStreaming] = useState(false);
  const [prevPlotId, setPrevPlotId] = useState(activePlotId);
  const [currentSimWater, setCurrentSimWater] = useState<number>(
    () => PLOT_SENSOR_MAP[activePlotId]?.baseWater ?? -10.5
  );

  if (prevPlotId !== activePlotId) {
    setPrevPlotId(activePlotId);
    setCurrentSimWater(PLOT_SENSOR_MAP[activePlotId]?.baseWater ?? -10.5);
  }

  const [lastInjected, setLastInjected] = useState<{
    time: string;
    waterLevel: number;
    status: "VALID" | "SUSPICIOUS" | "REJECTED";
  } | null>(null);
  const [isInjecting, setIsInjecting] = useState(false);

  const handleInjectReading = useCallback(
    async (customScenario?: SimulationScenario) => {
      setIsInjecting(true);
      const activeScenario = customScenario || scenario;
      const config = PLOT_SENSOR_MAP[activePlotId] || {
        serial: `SN-AWD-${activePlotId.replace("plot-", "")}`,
        cycle: `cycle-${activePlotId.replace("plot-", "")}`,
        baseWater: -10.0,
      };

      let nextWater: number;
      if (activeScenario === "dry_down") {
        nextWater = Number(Math.max(-14.0, currentSimWater - 1.5).toFixed(1));
      } else if (activeScenario === "re_flood") {
        nextWater = 4.0;
      } else {
        nextWater = -82.0;
      }

      setCurrentSimWater(nextWater);

      const payload: SensorObservationPayload = {
        sensor_serial_number: config.serial,
        plot_id: activePlotId,
        cultivation_cycle_id: config.cycle,
        observed_at: new Date().toISOString(),
        water_level: nextWater,
        raw_payload: { battery_v: 3.72, rssi: -68 },
      };

      try {
        const response = await api.observations.createSensorObservation(payload);
        if (response.data) {
          setLastInjected({
            time: new Date().toLocaleTimeString("en-US", { hour12: false }),
            waterLevel: response.data.water_level,
            status: response.data.validation_status,
          });
          onObservationCreated?.(response.data);
        }
      } finally {
        setIsInjecting(false);
      }
    },
    [activePlotId, currentSimWater, onObservationCreated, scenario]
  );

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isStreaming) {
      timerRef.current = setInterval(() => {
        handleInjectReading();
      }, 2000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isStreaming, handleInjectReading]);

  useEffect(() => {
    const handleSimulatorTick = (e: Event) => {
      const customEvent = e as CustomEvent<{
        plotId?: string;
        scenario?: SimulationScenario;
      }>;
      if (customEvent.detail?.scenario) {
        setScenario(customEvent.detail.scenario);
        handleInjectReading(customEvent.detail.scenario);
      } else {
        handleInjectReading();
      }
    };
    window.addEventListener("carbontensor:simulator-tick", handleSimulatorTick);
    return () => {
      window.removeEventListener("carbontensor:simulator-tick", handleSimulatorTick);
    };
  }, [handleInjectReading]);

  return (
    <div
      id="simulator"
      className="bg-card border border-border rounded-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="size-9 rounded-control bg-brand-muted text-brand flex items-center justify-center shrink-0">
          <IconBroadcast size={18} stroke={1.5} />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">
              In-Situ Piezometer Telemetry Simulator
            </span>
            <span className="text-[11px] font-mono text-subtle">({activePlotId})</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Inject hydrostatic readings to inspect live updates across the 3D cutaway, chart, and table.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <div className="inline-flex items-center p-1 rounded-control bg-muted border border-border gap-1">
          {[
            { id: "dry_down" as const, label: "Safe Drying (-1.5 cm)", icon: IconArrowDownRight },
            { id: "re_flood" as const, label: "Re-Flood (+4.0 cm)", icon: IconDroplet },
            { id: "sensor_fault" as const, label: "Fault (-82.0 cm)", icon: IconAlertOctagon },
          ].map((item) => {
            const Icon = item.icon;
            const active = scenario === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScenario(item.id)}
                className={cn(
                  "h-7 px-2.5 rounded-control text-xs font-medium inline-flex items-center gap-1 transition-brand cursor-pointer",
                  active
                    ? "bg-card text-foreground border border-border"
                    : "text-muted-foreground hover:text-foreground border border-transparent"
                )}
              >
                <Icon size={13} stroke={1.5} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <Button
          variant="primary"
          size="sm"
          disabled={isInjecting}
          onClick={() => handleInjectReading()}
        >
          <IconSend size={13} stroke={1.5} />
          <span>{isInjecting ? "Transmitting..." : "Transmit Reading"}</span>
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsStreaming(!isStreaming)}
        >
          {isStreaming ? (
            <>
              <IconPlayerPause size={13} stroke={1.5} />
              <span>Pause Stream</span>
            </>
          ) : (
            <>
              <IconPlayerPlay size={13} stroke={1.5} />
              <span>Auto 2s</span>
            </>
          )}
        </Button>

        {lastInjected && (
          <Badge
            status={lastInjected.status}
            label={`${lastInjected.waterLevel > 0 ? "+" : ""}${lastInjected.waterLevel.toFixed(1)} cm @ ${lastInjected.time}`}
            withDot
          />
        )}
      </div>
    </div>
  );
}
