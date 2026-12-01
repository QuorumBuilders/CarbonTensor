"use client";

import { useState, useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MOCK_PLOTS } from "@/lib/mock-data";
import type { Plot } from "@/types";
import {
  enrichPlots,
  type PlotEnriched,
  type PlotComplianceStatus,
} from "@/lib/plot-utils";
import {
  IconShieldCheck,
  IconAlertTriangle,
  IconBroadcast,
  IconSatellite,
  IconStack2,
  IconInfoCircle,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";

export { enrichPlots, type PlotEnriched, type PlotComplianceStatus };

const STATUS_STYLES: Record<
  PlotComplianceStatus,
  {
    pathOptions: {
      color: string;
      fillColor: string;
      fillOpacity: number;
      weight: number;
    };
    badgeClass: string;
    icon: typeof IconShieldCheck;
  }
> = {
  COMPLIANT: {
    pathOptions: {
      color: "#3F8851",
      fillColor: "#0B4D25",
      fillOpacity: 0.35,
      weight: 2,
    },
    badgeClass: "bg-status-success-bg text-status-success-fg border-border",
    icon: IconShieldCheck,
  },
  NON_COMPLIANT: {
    pathOptions: {
      color: "#7A1C18",
      fillColor: "#FDF0ED",
      fillOpacity: 0.6,
      weight: 2.5,
    },
    badgeClass: "bg-status-error-bg text-status-error-fg border-border",
    icon: IconAlertTriangle,
  },
  SENSOR_FAULT: {
    pathOptions: {
      color: "#7A4D05",
      fillColor: "#FDF5E6",
      fillOpacity: 0.6,
      weight: 2.5,
    },
    badgeClass: "bg-status-warning-bg text-status-warning-fg border-border",
    icon: IconBroadcast,
  },
  RADAR_DISCREPANCY: {
    pathOptions: {
      color: "#F15A24",
      fillColor: "#FDF0EB",
      fillOpacity: 0.6,
      weight: 2.5,
    },
    badgeClass: "bg-accent-muted text-accent border-border",
    icon: IconSatellite,
  },
};

interface PlotMapProps {
  plots?: Plot[];
  selectedPlotId?: string | null;
  onSelectPlot?: (plotId: string) => void;
}

const MAP_CENTER: [number, number] = [12.741, 4.533];

export function PlotMap({
  plots = MOCK_PLOTS,
  selectedPlotId,
  onSelectPlot,
}: PlotMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  const enrichedPlots = enrichPlots(plots);
  const [filter, setFilter] = useState<string>("ALL");

  const filteredPlots = enrichedPlots.filter((p) => {
    if (filter === "ALL") return true;
    if (filter === "COMPLIANT") return p.complianceStatus === "COMPLIANT";
    if (filter === "NON_COMPLIANT") return p.complianceStatus === "NON_COMPLIANT";
    if (filter === "ANOMALY")
      return p.complianceStatus === "SENSOR_FAULT" || p.complianceStatus === "RADAR_DISCREPANCY";
    return true;
  });

  useEffect(() => {
    if (!mapContainerRef.current) return;
    const container = mapContainerRef.current;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }
    if ((container as unknown as { _leaflet_id?: number })._leaflet_id) {
      delete (container as unknown as { _leaflet_id?: number })._leaflet_id;
    }

    const map = L.map(container, {
      center: MAP_CENTER,
      zoom: 14,
      scrollWheelZoom: false,
    });

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      }
    ).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);

    filteredPlots.forEach((plot) => {
      const coords = plot.boundary.coordinates[0].map(
        ([lng, lat]) => [lat, lng] as [number, number]
      );
      const style = STATUS_STYLES[plot.complianceStatus];
      const isSelected = selectedPlotId === plot.id;

      const polygon = L.polygon(coords, {
        color: isSelected ? "#F15A24" : style.pathOptions.color,
        fillColor: style.pathOptions.fillColor,
        fillOpacity: style.pathOptions.fillOpacity,
        weight: isSelected ? 4 : style.pathOptions.weight,
      });

      polygon.on("click", () => {
        onSelectPlot?.(plot.id);
      });

      const warningHtml =
        plot.complianceStatus === "NON_COMPLIANT"
          ? `<div style="padding:6px;background:#FDF0ED;border-radius:6px;font-size:11px;color:#7A1C18;line-height:1.2;margin-bottom:6px;">Continuous submersion exceeds 21 days limit. Methane avoidance dividend withheld.</div>`
          : plot.complianceStatus === "RADAR_DISCREPANCY"
          ? `<div style="padding:6px;background:#FDF0EB;border-radius:6px;font-size:11px;color:#CE4312;line-height:1.2;margin-bottom:6px;">Sentinel-1 Radar flags wet standing water while sensor reports dry.</div>`
          : "";

      const statusBadgeStyle =
        plot.complianceStatus === "COMPLIANT"
          ? "background:#EAF3ED;color:#0B4D25;border-color:#9CC9AB;"
          : plot.complianceStatus === "NON_COMPLIANT"
          ? "background:#FDF0ED;color:#7A1C18;border-color:#EE6A3B;"
          : plot.complianceStatus === "SENSOR_FAULT"
          ? "background:#FDF5E6;color:#7A4D05;border-color:#F5B09A;"
          : "background:#FDF0EB;color:#CE4312;border-color:#F5B09A;";

      const popupHtml = `
        <div style="padding:2px;max-width:240px;color:#161321;font-family:inherit;">
          <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #E2DFEA;padding-bottom:6px;margin-bottom:6px;">
            <span style="font-family:monospace;font-weight:500;font-size:12px;color:#0B4D25;">${plot.id.toUpperCase()}</span>
            <span style="display:inline-block;padding:2px 6px;border-radius:9999px;font-size:10px;font-weight:500;border:1px solid;${statusBadgeStyle}">
              ${plot.statusLabel}
            </span>
          </div>
          <div style="font-size:11px;line-height:1.6;margin-bottom:6px;">
            <div style="display:flex;justify-content:space-between;"><span style="color:#685E8A;">Farmer:</span><span>${plot.farmerName}</span></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:#685E8A;">Rice Variety:</span><span>${plot.rice_variety}</span></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:#685E8A;">Area:</span><span style="font-variant-numeric:tabular-nums;">${plot.calculated_area.toFixed(2)} ha</span></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:#685E8A;">Water Depth:</span><span style="font-family:monospace;font-variant-numeric:tabular-nums;">${plot.currentWaterLevel > 0 ? "+" : ""}${plot.currentWaterLevel.toFixed(1)} cm</span></div>
          </div>
          ${warningHtml}
          <div style="padding-top:4px;display:flex;align-items:center;justify-content:space-between;font-size:10px;color:#685E8A;border-top:1px solid #F0EEF4;">
            <span>AWD Drying: ${plot.dryingEpisodeDays}d</span>
            <span style="color:#0B4D25;font-weight:500;">Select Plot →</span>
          </div>
        </div>
      `;

      polygon.bindPopup(popupHtml, { className: "carbontensor-map-popup" });
      polygon.addTo(layerGroup);

      const centerLat = coords.reduce((acc, c) => acc + c[0], 0) / coords.length;
      const centerLng = coords.reduce((acc, c) => acc + c[1], 0) / coords.length;

      L.circleMarker([centerLat, centerLng], {
        radius: 4,
        color: style.pathOptions.color,
        fillColor: "#FFFFFF",
        fillOpacity: 1,
        weight: 2,
      }).addTo(layerGroup);
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      if ((container as unknown as { _leaflet_id?: number })._leaflet_id) {
        delete (container as unknown as { _leaflet_id?: number })._leaflet_id;
      }
    };
  }, [filteredPlots, selectedPlotId, onSelectPlot]);

  return (
    <div className="relative w-full h-[560px] rounded-card overflow-hidden border border-border bg-card flex flex-col">
      <div className="z-10 bg-card px-4 py-2.5 border-b border-border flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <div className="size-6 rounded-control bg-brand flex items-center justify-center text-brand-foreground">
            <IconStack2 size={13} stroke={1.5} />
          </div>
          <div>
            <span className="font-medium text-foreground">Argungu Rice Basin Cluster</span>
            <span className="ml-2 text-subtle font-mono text-[11px] tabular-nums">
              12.741° N, 4.533° E
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-muted p-0.5 rounded-control border border-border">
          {[
            { id: "ALL", label: `All (${enrichedPlots.length})` },
            { id: "COMPLIANT", label: "Compliant" },
            { id: "NON_COMPLIANT", label: "Violations" },
            { id: "ANOMALY", label: "Anomalies" },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={cn(
                "px-2.5 py-1 rounded-control text-[11px] font-medium transition-brand cursor-pointer",
                filter === btn.id
                  ? "bg-card text-foreground border border-border"
                  : "text-muted-foreground hover:text-foreground border border-transparent"
              )}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative flex-1 w-full min-h-0">
        <div ref={mapContainerRef} className="w-full h-full z-0" />

        <div className="absolute bottom-3 left-3 z-[400] bg-card px-2.5 py-1.5 rounded-control border border-border flex items-center gap-1.5 text-[11px] text-muted-foreground max-w-sm">
          <IconSatellite size={14} stroke={1.5} className="text-brand shrink-0" />
          <span>Sentinel-1 Radar Cross-Check (Sample) • Copernicus SAR</span>
        </div>

        <div className="absolute top-3 right-3 z-[400] bg-card p-2.5 rounded-control border border-border space-y-1 text-[11px]">
          <div className="font-medium text-foreground flex items-center gap-1 pb-1 border-b border-border">
            <IconInfoCircle size={12} stroke={1.5} className="text-subtle" />
            <span>Map Legend</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-control bg-brand border border-brand inline-block" />
            <span className="text-muted-foreground">AWD Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-control bg-status-error-bg border border-status-error-fg inline-block" />
            <span className="text-muted-foreground">Flooding Violation</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-control bg-status-warning-bg border border-status-warning-fg inline-block" />
            <span className="text-muted-foreground">Sensor Fault</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-control bg-accent-muted border border-accent inline-block" />
            <span className="text-muted-foreground">Radar Discrepancy</span>
          </div>
        </div>
      </div>
    </div>
  );
}
