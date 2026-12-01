import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import {
  EnterpriseDataTable,
  type EnterpriseColumnDef,
  type BulkActionDef,
} from "@/components/table/EnterpriseDataTable";
import { Badge } from "@/components/ui/badge";

interface SampleRow {
  id: string;
  name: string;
  status: "COMPLIANT" | "NON_COMPLIANT" | "SENSOR_FAULT";
  depthCm: number;
}

const SAMPLE_ROWS: SampleRow[] = [
  { id: "plot-001", name: "Aminu Bello", status: "COMPLIANT", depthCm: -12.5 },
  { id: "plot-002", name: "Fatima Usman", status: "COMPLIANT", depthCm: -10.5 },
  { id: "plot-003", name: "Sanusi Garba", status: "NON_COMPLIANT", depthCm: 4.8 },
  { id: "plot-004", name: "Balarabe Yusuf", status: "SENSOR_FAULT", depthCm: -82.0 },
];

const COLUMNS: EnterpriseColumnDef<SampleRow>[] = [
  {
    id: "id",
    accessorKey: "id",
    header: "Plot ID",
    cell: ({ row }) => <span className="font-mono">{row.original.id}</span>,
    enableSorting: true,
    enableHiding: false,
  },
  {
    id: "name",
    accessorKey: "name",
    header: "Farmer",
    enableSorting: true,
  },
  {
    id: "depthCm",
    accessorKey: "depthCm",
    header: "Water Depth",
    cell: ({ row }) => (
      <span className="font-mono tabular-nums">{row.original.depthCm.toFixed(1)} cm</span>
    ),
    enableSorting: true,
  },
  {
    id: "status",
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <Badge status={row.original.status} />,
    enableSorting: true,
  },
];

describe("EnterpriseDataTable", () => {
  it("renders loading skeleton state", () => {
    render(
      <EnterpriseDataTable
        title="Enrolled Plots"
        data={[]}
        columns={COLUMNS}
        getRowId={(r) => r.id}
        isLoading
      />
    );
    expect(screen.getByTestId("enterprise-table-skeleton")).toBeInTheDocument();
  });

  it("renders error state with retry action", () => {
    const onRetry = vi.fn();
    render(
      <EnterpriseDataTable
        title="Enrolled Plots"
        data={[]}
        columns={COLUMNS}
        getRowId={(r) => r.id}
        error="Telemetry endpoint timed out"
        onRetry={onRetry}
      />
    );
    expect(screen.getByText(/Telemetry endpoint timed out/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Retry/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("renders empty state with reset action", () => {
    const onReset = vi.fn();
    render(
      <EnterpriseDataTable
        title="Enrolled Plots"
        data={[]}
        columns={COLUMNS}
        getRowId={(r) => r.id}
        emptyTitle="No plots match filter"
        emptyActionLabel="Reset Filters"
        onEmptyAction={onReset}
      />
    );
    expect(screen.getByText("No plots match filter")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reset Filters" }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });

  it("supports search, faceted status filtering, density toggle, and pagination", () => {
    render(
      <EnterpriseDataTable
        title="Enrolled Plots"
        data={SAMPLE_ROWS}
        columns={COLUMNS}
        getRowId={(r) => r.id}
        searchPlaceholder="Search plots..."
        facetedFilter={{
          columnId: "status",
          label: "Status",
          options: [
            { value: "COMPLIANT", label: "AWD Compliant" },
            { value: "NON_COMPLIANT", label: "Flooding Violation" },
          ],
        }}
        initialPageSize={2}
        liveIndicator="LIVE"
      />
    );

    expect(screen.getByText("LIVE")).toBeInTheDocument();
    // Page 1 shows 2 rows
    expect(screen.getByText("plot-001")).toBeInTheDocument();
    expect(screen.queryByText("plot-003")).not.toBeInTheDocument();

    // Next page shows plot-003
    fireEvent.click(screen.getByRole("button", { name: /Next/i }));
    expect(screen.getByText("plot-003")).toBeInTheDocument();

    // Search filters down to Balarabe
    fireEvent.change(screen.getByPlaceholderText("Search plots..."), {
      target: { value: "Balarabe" },
    });
    expect(screen.getByText("plot-004")).toBeInTheDocument();
    expect(screen.queryByText("plot-003")).not.toBeInTheDocument();

    // Clear search and toggle density
    fireEvent.change(screen.getByPlaceholderText("Search plots..."), {
      target: { value: "" },
    });
    const densityBtn = screen.getByRole("button", { name: /Density/i });
    fireEvent.click(densityBtn);
    expect(screen.getByTestId("enterprise-table-container")).toHaveAttribute(
      "data-density",
      "compact"
    );
  });

  it("supports keyboard row navigation (ArrowDown, Space select, Enter activate) and bulk AlertDialog confirmation", async () => {
    const onActivate = vi.fn();
    const onBulkFlag = vi.fn();
    const bulkActions: BulkActionDef<SampleRow>[] = [
      {
        id: "flag",
        label: "Flag Selected",
        variant: "danger",
        confirmTitle: "Confirm Flagging",
        confirmDescription: (rows) => `Flag ${rows.length} selected plot(s) for field audit?`,
        confirmButtonLabel: "Confirm Flag",
        onConfirm: onBulkFlag,
      },
    ];

    render(
      <EnterpriseDataTable
        title="Enrolled Plots"
        data={SAMPLE_ROWS}
        columns={COLUMNS}
        getRowId={(r) => r.id}
        enableSelection
        bulkActions={bulkActions}
        onRowActivate={onActivate}
      />
    );

    const rows = screen.getAllByRole("row");
    // rows[0] is header, rows[1] is plot-001, rows[2] is plot-002
    rows[1].focus();
    fireEvent.keyDown(rows[1], { key: "ArrowDown" });
    expect(document.activeElement).toBe(rows[2]);

    fireEvent.keyDown(rows[2], { key: "Enter" });
    expect(onActivate).toHaveBeenCalledWith(SAMPLE_ROWS[1]);

    fireEvent.keyDown(rows[2], { key: " " });
    expect(screen.getByText(/1 selected/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Flag Selected/i }));
    expect(onBulkFlag).not.toHaveBeenCalled();
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    expect(screen.getByText(/Flag 1 selected plot\(s\) for field audit\?/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Confirm Flag" }));
    await waitFor(() => {
      expect(onBulkFlag).toHaveBeenCalledWith([SAMPLE_ROWS[1]]);
    });
  });
});

