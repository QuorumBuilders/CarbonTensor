import { describe, expect, it } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { AnomalyQueueTable } from "@/components/verifier/AnomalyQueueTable";

describe("AnomalyQueueTable (EnterpriseDataTable integration)", () => {
  it("requires AlertDialog confirmation with auditor note to bulk resolve anomalies", async () => {
    render(<AnomalyQueueTable />);

    expect(screen.getByText("plot-004")).toBeInTheDocument();
    const checkboxes = screen.getAllByRole("checkbox");
    fireEvent.click(checkboxes[1]);

    fireEvent.click(screen.getByRole("button", { name: /Resolve Selected/i }));
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();

    const noteInput = screen.getByLabelText(/Audit Note/i);
    fireEvent.change(noteInput, { target: { value: "Sensor recalibrated on site" } });
    fireEvent.click(screen.getByRole("button", { name: /Confirm Resolution/i }));

    await waitFor(() => {
      expect(screen.getByText("Resolved")).toBeInTheDocument();
    });
  });
});
