"use client";

import { useMemo, useState } from "react";
import { IconEye, IconCheck, IconClock } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import {
  EnterpriseDataTable,
  type BulkActionDef,
  type EnterpriseColumnDef,
} from "@/components/table/EnterpriseDataTable";

export type AnomalySeverity = "CRITICAL" | "WARNING";

export interface AnomalyItem {
  id: string;
  plotId: string;
  farmerName: string;
  farmerPhone: string;
  riceVariety: string;
  flagReason: string;
  severity: AnomalySeverity;
  telemetrySource: string;
  detectedAt: string;
  waterLevel: number;
  status: "ACTIVE" | "UNDER_REVIEW" | "RESOLVED";
  recommendedAction: string;
  auditorNote?: string;
}

const SEED_ANOMALIES: AnomalyItem[] = [
  {
    id: "anom-001",
    plotId: "plot-004",
    farmerName: "Balarabe Yusuf",
    farmerPhone: "+234 807 678 9012",
    riceVariety: "FARO 52 (Wita 4)",
    flagReason:
      "Impossible Telemetry: Sensor logged -82.0 cm exceeding physical piezometer tube depth limit (-40.0 cm).",
    severity: "CRITICAL",
    telemetrySource: "Sensor SN-AWD-004",
    detectedAt: "2026-10-27T08:15:00Z",
    waterLevel: -82.0,
    status: "ACTIVE",
    recommendedAction:
      "Dispatch Argungu Cluster field technician to inspect piezometer hardware and recalibrate sensor probe.",
  },
  {
    id: "anom-002",
    plotId: "plot-003",
    farmerName: "Sanusi Garba",
    farmerPhone: "+234 805 567 8901",
    riceVariety: "FARO 44 (Sippi)",
    flagReason:
      "Continuous Flooding Violation: Zero dry episodes across 25 days. Submerged constantly at +4.8 cm.",
    severity: "WARNING",
    telemetrySource: "Piezometer SN-AWD-003",
    detectedAt: "2026-10-25T11:42:00Z",
    waterLevel: 4.8,
    status: "ACTIVE",
    recommendedAction:
      "Issue non-compliance notice to farmer and request cooperative water gate closure to initiate AWD aeration cycle.",
  },
];

interface AnomalyQueueTableProps {
  onInspectPlot?: (plotId: string) => void;
}

export function AnomalyQueueTable({ onInspectPlot }: AnomalyQueueTableProps) {
  const [items, setItems] = useState<AnomalyItem[]>(SEED_ANOMALIES);
  const [inspectingItem, setInspectingItem] = useState<AnomalyItem | null>(null);
  const [simulatedError, setSimulatedError] = useState<string | null>(null);

  const handleUpdateStatus = (
    ids: string[],
    nextStatus: "UNDER_REVIEW" | "RESOLVED",
    note?: string
  ) => {
    setItems((prev) =>
      prev.map((item) =>
        ids.includes(item.id)
          ? { ...item, status: nextStatus, auditorNote: note ?? item.auditorNote }
          : item
      )
    );
    setInspectingItem((prev) =>
      prev && ids.includes(prev.id)
        ? { ...prev, status: nextStatus, auditorNote: note ?? prev.auditorNote }
        : prev
    );
  };

  const columns = useMemo<EnterpriseColumnDef<AnomalyItem>[]>(
    () => [
      {
        id: "plotId",
        accessorKey: "plotId",
        header: "Plot ID",
        cell: ({ row }) => (
          <span className="font-mono font-medium text-foreground">
            {row.original.plotId}
          </span>
        ),
        enableHiding: false,
      },
      {
        id: "farmerName",
        accessorKey: "farmerName",
        header: "Farmer",
        cell: ({ row }) => (
          <div>
            <div className="font-medium text-foreground">{row.original.farmerName}</div>
            <div className="text-[11px] font-mono text-subtle">
              {row.original.farmerPhone}
            </div>
          </div>
        ),
      },
      {
        id: "flagReason",
        accessorKey: "flagReason",
        header: "Anomaly & Water Depth",
        cell: ({ row }) => (
          <div className="max-w-sm">
            <p className="text-xs text-foreground line-clamp-2">
              {row.original.flagReason}
            </p>
            <div className="text-[11px] font-mono text-muted-foreground mt-0.5 tabular-nums">
              Logged: {row.original.waterLevel > 0 ? "+" : ""}
              {row.original.waterLevel.toFixed(1)} cm
            </div>
            {row.original.auditorNote && (
              <div className="text-[11px] font-mono text-brand mt-0.5">
                Note: {row.original.auditorNote}
              </div>
            )}
          </div>
        ),
      },
      {
        id: "severity",
        accessorKey: "severity",
        header: "Severity",
        cell: ({ row }) => <Badge status={row.original.severity} withDot />,
      },
      {
        id: "telemetrySource",
        accessorKey: "telemetrySource",
        header: "Sensor",
        cell: ({ row }) => (
          <span className="font-mono text-muted-foreground">
            {row.original.telemetrySource}
          </span>
        ),
      },
      {
        id: "status",
        accessorKey: "status",
        header: "Audit State",
        cell: ({ row }) => <Badge status={row.original.status} withDot />,
      },
      {
        id: "actions",
        header: "",
        enableSorting: false,
        cell: ({ row }) => (
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              setInspectingItem(row.original);
              onInspectPlot?.(row.original.plotId);
            }}
          >
            <IconEye size={13} stroke={1.5} />
            <span>Inspect</span>
          </Button>
        ),
      },
    ],
    [onInspectPlot]
  );

  const bulkActions = useMemo<BulkActionDef<AnomalyItem>[]>(
    () => [
      {
        id: "review",
        label: "Mark Under Review",
        variant: "outline",
        confirmTitle: "Mark Anomalies Under Review",
        confirmDescription: (rows) =>
          `Place ${rows.length} flagged parcel(s) into active VVB investigation?`,
        confirmButtonLabel: "Mark Under Review",
        onConfirm: (rows) => {
          handleUpdateStatus(
            rows.map((r) => r.id),
            "UNDER_REVIEW"
          );
        },
      },
      {
        id: "resolve",
        label: "Resolve Selected",
        variant: "primary",
        confirmTitle: "Confirm Anomaly Resolution",
        confirmDescription: (rows) =>
          `Resolve ${rows.length} flagged MRV observation(s) and append your VVB auditor note to the dossier?`,
        confirmButtonLabel: "Confirm Resolution",
        requiresNote: true,
        notePlaceholder: "e.g., Sensor probe recalibrated and verified against field log",
        onConfirm: (rows, note) => {
          handleUpdateStatus(
            rows.map((r) => r.id),
            "RESOLVED",
            note
          );
        },
      },
    ],
    []
  );

  return (
    <>
      <EnterpriseDataTable
        title="MRV Anomaly Flag Queue"
        subtitle="Rejected DRF observations and continuous flooding violations awaiting VVB reconciliation."
        data={items}
        columns={columns}
        getRowId={(r) => r.id}
        error={simulatedError}
        onRetry={() => setSimulatedError(null)}
        emptyTitle="Zero flagged telemetry anomalies"
        emptyDescription="All active piezometers and satellite passes meet AWD aeration guidelines."
        emptyActionLabel="Reset Filters"
        searchPlaceholder="Search plot, farmer, or flag reason..."
        facetedFilter={{
          columnId: "severity",
          label: "Severity",
          options: [
            { value: "CRITICAL", label: "Critical" },
            { value: "WARNING", label: "Warning" },
          ],
        }}
        enableSelection
        bulkActions={bulkActions}
        initialPinnedLeft={["plotId"]}
        initialPageSize={5}
        liveIndicator="LIVE"
        liveLabel="DRF Validation Gate"
        onRowActivate={(row) => setInspectingItem(row)}
        headerActions={
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              setSimulatedError(
                "Simulated DRF /observations/ timeout — click Retry to restore queue."
              )
            }
          >
            Simulate Error
          </Button>
        }
      />

      <Dialog
        open={Boolean(inspectingItem)}
        onOpenChange={(open) => {
          if (!open) setInspectingItem(null);
        }}
        title={
          inspectingItem
            ? `Anomaly Investigation • ${inspectingItem.plotId}`
            : "Anomaly Investigation"
        }
        description={inspectingItem?.telemetrySource}
      >
        {inspectingItem && (
          <div className="flex flex-col gap-4 text-xs">
            <div className="flex items-center justify-between gap-2 p-3 rounded-control bg-background border border-border">
              <div>
                <div className="font-medium text-foreground">
                  {inspectingItem.farmerName} ({inspectingItem.riceVariety})
                </div>
                <div className="font-mono text-subtle mt-0.5">
                  {inspectingItem.farmerPhone} • Logged{" "}
                  <span className="tabular-nums">
                    {inspectingItem.waterLevel > 0 ? "+" : ""}
                    {inspectingItem.waterLevel.toFixed(1)} cm
                  </span>
                </div>
              </div>
              <Badge status={inspectingItem.status} withDot />
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-mono uppercase tracking-wider text-[10px] text-subtle">
                Validation Rejection Detail
              </span>
              <p className="text-foreground leading-relaxed">
                {inspectingItem.flagReason}
              </p>
            </div>

            <div className="p-3 rounded-control bg-brand-muted/50 border border-brand/20 flex flex-col gap-1">
              <span className="font-mono uppercase tracking-wider text-[10px] text-brand">
                Recommended Field Action
              </span>
              <p className="text-foreground leading-relaxed">
                {inspectingItem.recommendedAction}
              </p>
            </div>

            <div className="pt-3 border-t border-border flex items-center justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleUpdateStatus([inspectingItem.id], "UNDER_REVIEW")}
              >
                <IconClock size={14} stroke={1.5} />
                <span>Mark Under Review</span>
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() =>
                  handleUpdateStatus(
                    [inspectingItem.id],
                    "RESOLVED",
                    "Resolved during dossier inspection"
                  )
                }
              >
                <IconCheck size={14} stroke={1.5} />
                <span>Resolve Anomaly</span>
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
