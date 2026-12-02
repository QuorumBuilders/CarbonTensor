import { describe, expect, it } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { PaymentsLedgerTable } from "@/components/finance/PaymentsLedgerTable";
import { MOCK_PAYMENTS } from "@/lib/mock-data";

describe("PaymentsLedgerTable (EnterpriseDataTable integration)", () => {
  it("confirms batch sandbox disbursement via AlertDialog for selected pending rows", async () => {
    render(<PaymentsLedgerTable initialPayments={MOCK_PAYMENTS} />);

    const checkboxes = screen.getAllByRole("checkbox");
    fireEvent.click(checkboxes[1]);

    fireEvent.click(screen.getByRole("button", { name: /Disburse Selected/i }));
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Execute Sandbox Batch/i }));
    await waitFor(() => {
      expect(screen.getAllByText(/Sandbox Settled/i).length).toBeGreaterThanOrEqual(1);
    });
  });
});
