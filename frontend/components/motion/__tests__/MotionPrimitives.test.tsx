import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AnimatedNumber, Reveal, ScaleBar } from "@/components/motion/MotionPrimitives";
import { ClaimsFaq } from "@/components/landing/ClaimsFaq";

describe("MotionPrimitives & Smooth Accordion", () => {
  it("renders Reveal and ScaleBar with visible DOM defaults", () => {
    render(
      <div>
        <Reveal>
          <span>AWD Plot Aggregate</span>
        </Reveal>
        <ScaleBar data-testid="scale-track">
          <div>70% Farmers</div>
        </ScaleBar>
      </div>
    );

    expect(screen.getByText("AWD Plot Aggregate")).toBeVisible();
    expect(screen.getByTestId("scale-track")).toHaveClass("origin-left");
  });

  it("renders AnimatedNumber synchronously on mount with exact formatting", () => {
    const { rerender } = render(
      <AnimatedNumber value={-15.0} decimals={1} signed suffix=" cm" />
    );
    expect(screen.getByText("-15.0 cm")).toBeInTheDocument();

    rerender(<AnimatedNumber value={5.0} decimals={1} signed suffix=" cm" />);
    expect(document.body.textContent).toContain("cm");
  });

  it("toggles ClaimsFaq panel data-open and aria-hidden attributes cleanly", () => {
    render(<ClaimsFaq />);
    const panel0 = document.getElementById("faq-panel-0");
    const panel1 = document.getElementById("faq-panel-1");
    expect(panel0).toHaveAttribute("data-open", "true");
    expect(panel0).toHaveAttribute("aria-hidden", "false");
    expect(panel1).toHaveAttribute("data-open", "false");
    expect(panel1).toHaveAttribute("aria-hidden", "true");

    const buttons = screen.getAllByRole("button");
    fireEvent.click(buttons[1]);
    expect(panel0).toHaveAttribute("data-open", "false");
    expect(panel1).toHaveAttribute("data-open", "true");
  });
});
