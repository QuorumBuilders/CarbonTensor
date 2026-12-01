"use client";

import { useMemo } from "react";
import type { Plot } from "@/types";
import { enrichPlots, type PlotEnriched } from "@/lib/plot-utils";
import { IconEye, IconPlus } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  EnterpriseDataTable,
  type BulkActionDef,
  type EnterpriseColumnDef,
} from "@/components/table/EnterpriseDataTable";

interface PlotsTableProps {
  plots: Plot[];
  selectedPlotId?: string | null;
  onSelectPlot?: (plotId: string) => void;
  onOpenRegisterModal?: () => void;
  flashingPlotId?: string | null;
  waterLevelOverrides?: Record<string, number>;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onBulkFlagPlots?: (plots: PlotEnriched[]) => void;
}

function MiniSparkline({ plotId, level }: { plotId: string; level: number }) {
  let points = "0,14 10,12 20,8 30,16 40,10";
  let stroke = "var(--brand)";

  if (level < -40) {
    points = "0,6 10,8 20,10 30,12 40,22";
    stroke = "var(--status-error-fg)";
  } else if (level > 0) {
    points = "0,6 10,5 20,6 30,5 40,5";
    stroke = "var(--accent)";
  } else if (plotId === "plot-001") {
    points = "0,4 10,10 20,16 30,20 40,17";
  } else if (plotId === "plot-002") {
    points = "0,5 10,11 20,15 30,18 40,16";
  }

  return (
    <svg className="w-9 h-5 shrink-0 overflow-visible" viewBox="0 0 40 24" aria-hidden="true">
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
      <circle
        cx="40"
        cy={level < -40 ? 22 : level > 0 ? 5 : 17}
        r="2.25"
        fill={stroke}
      />
    </svg>
  );
}

export function PlotsTable({
  plots,
  selectedPlotId,
  onSelectPlot,
  onOpenRegisterModal,
  flashingPlotId,
  waterLevelOverrides,
  isLoading = false,
  error = null,
  onRetry,
  onBulkFlagPlots,
}: PlotsTableProps) {
  const enrichedPlots = useMemo<PlotEnriched[]>(() => {
    const base = enrichPlots(plots);
    if (!waterLevelOverrides) return base;
    return base.map((plot) => {
      const override = waterLevelOverrides[plot.id];
      if (override === undefined) return plot;
      return {
        ...plot,
        currentWaterLevel: override,
      };
    });
  }, [plots, waterLevelOverrides]);

  const columns = useMemo<EnterpriseColumnDef<PlotEnriched>[]>(
    () => [
      {
        id: "id",
        accessorKey: "id",
        header: "Plot Code",
        cell: ({ row }) => (
          <span className="font-mono font-medium text-foreground">{row.original.id}</span>
        ),
        enableHiding: false,
      },
      {
        id: "farmerName",
        accessorKey: "farmerName",
        header: "Farmer & Parcel",
        cell: ({ row }) => (
          <div className="min-w-[160px]">
            <div className="font-medium text-foreground">{row.original.farmerName}</div>
            <div className="text-[11px] text-muted-foreground truncate max-w-[220px]">
              {row.original.farm}
            </div>
          </div>
        ),
      },
      {
        id: "rice_variety",
        accessorKey: "rice_variety",
        header: "Variety",
        cell: ({ row }) => (
          <span className="text-muted-foreground">{row.original.rice_variety}</span>
        ),
      },
      {
        id: "calculated_area",
        accessorKey: "calculated_area",
        header: "Area (ha)",
        cell: ({ row }) => (
          <span className="font-mono tabular-nums text-foreground">
            {row.original.calculated_area.toFixed(2)} ha
          </span>
        ),
      },
      {
        id: "currentWaterLevel",
        accessorKey: "currentWaterLevel",
        header: "Water Table",
        cell: ({ row }) => {
          const level = row.original.currentWaterLevel;
          return (
            <div className="flex items-center gap-2.5">
              <MiniSparkline plotId={row.original.id} level={level} />
              <span className="font-mono tabular-nums font-medium text-foreground">
                {level > 0 ? "+" : ""}
                {level.toFixed(1)} cm
              </span>
            </div>
          );
        },
      },
      {
        id: "dryingEpisodeDays",
        accessorKey: "dryingEpisodeDays",
        header: "Dry Days",
        cell: ({ row }) => (
          <span className="font-mono tabular-nums text-muted-foreground">
            {row.original.dryingEpisodeDays}d
          </span>
        ),
      },
      {
        id: "complianceStatus",
        accessorKey: "complianceStatus",
        header: "AWD Status",
        cell: ({ row }) => <Badge status={row.original.complianceStatus} withDot />,
      },
      {
        id: "actions",
        header: "",
        enableSorting: false,
        cell: ({ row }) => (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectPlot?.(row.original.id);
            }}
            aria-label={`Inspect ${row.original.id}`}
            className="h-8 px-2.5 rounded-control border border-border bg-background hover:bg-muted text-xs font-medium text-foreground inline-flex items-center gap-1 transition-brand cursor-pointer"
          >
            <IconEye size={13} stroke={1.5} />
            <span>Inspect</span>
          </button>
        ),
      },
    ],
    [onSelectPlot]
  );

  const bulkActions = useMemo<BulkActionDef<PlotEnriched>[]>(
    () => [
      {
        id: "flag-audit",
        label: "Flag Selected for Audit",
        variant: "danger",
        confirmTitle: "Confirm Field Audit Flagging",
        confirmDescription: (rows) =>
          `Flag ${rows.length} selected parcel(s) (${rows
            .map((r) => r.id)
            .join(", ")}) for Argungu Cluster field inspection?`,
        confirmButtonLabel: "Confirm Flag",
        onConfirm: (rows) => {
          onBulkFlagPlots?.(rows);
        },
      },
    ],
    [onBulkFlagPlots]
  );

  return (
    <EnterpriseDataTable
      title="Cooperative Enrolled Plots Roster"
      subtitle="Keyboard-navigable roster synced to the GIS map, 3D hydrology cutaway, and 30-day sensor chart."
      data={enrichedPlots}
      columns={columns}
      getRowId={(r) => r.id}
      isLoading={isLoading}
      error={error}
      onRetry={onRetry}
      emptyTitle="No enrolled plots match your filter"
      emptyDescription="Reset your search or compliance filter to view all registered parcels."
      emptyActionLabel="Reset Filters"
      searchPlaceholder="Search plot ID, farmer, or variety..."
      facetedFilter={{
        columnId: "complianceStatus",
        label: "Compliance status",
        options: [
          { value: "COMPLIANT", label: "Compliant" },
          { value: "NON_COMPLIANT", label: "Flooding" },
          { value: "SENSOR_FAULT", label: "Sensor Fault" },
          { value: "RADAR_DISCREPANCY", label: "Radar Check" },
        ],
      }}
      enableSelection
      bulkActions={bulkActions}
      activeRowId={selectedPlotId}
      flashingRowId={flashingPlotId}
      onRowActivate={(row) => onSelectPlot?.(row.id)}
      initialPinnedLeft={["id"]}
      initialPageSize={5}
      liveIndicator="LIVE"
      liveLabel="4x Daily Telemetry"
      headerActions={
        onOpenRegisterModal && (
          <Button variant="accent" size="sm" onClick={onOpenRegisterModal}>
            <IconPlus size={14} stroke={1.5} />
            <span>Enroll Plot</span>
          </Button>
        )
      }
    />
  );
}
