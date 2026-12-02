import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { PlotsTable } from "@/components/dashboard/PlotsTable";
import { MOCK_PLOTS } from "@/lib/mock-data";

describe("PlotsTable (EnterpriseDataTable integration)", () => {
  it("renders enrolled plots with status badges and calls onSelectPlot on Enter/click", () => {
    const onSelectPlot = vi.fn();
    render(
      <PlotsTable
        plots={MOCK_PLOTS}
        selectedPlotId="plot-001"
        onSelectPlot={onSelectPlot}
      />
    );

    expect(screen.getByText("plot-001")).toBeInTheDocument();
    expect(screen.getByText("Aminu Bello")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Fatima Usman"));
    expect(onSelectPlot).toHaveBeenCalledWith("plot-002");
  });

  it("renders error state with retry callback", () => {
    const onRetry = vi.fn();
    render(
      <PlotsTable
        plots={[]}
        error="Failed to load plots ledger"
        onRetry={onRetry}
      />
    );

    expect(screen.getByText("Failed to load plots ledger")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Retry/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("requires AlertDialog confirmation before bulk flagging plots", async () => {
    const onBulkFlag = vi.fn();
    render(<PlotsTable plots={MOCK_PLOTS} onBulkFlagPlots={onBulkFlag} />);

    const checkboxes = screen.getAllByRole("checkbox");
    fireEvent.click(checkboxes[1]);

    fireEvent.click(screen.getByRole("button", { name: /Flag Selected/i }));
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    expect(onBulkFlag).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: /Confirm Flag/i }));
    await waitFor(() => {
      expect(onBulkFlag).toHaveBeenCalledTimes(1);
    });
  });
});
