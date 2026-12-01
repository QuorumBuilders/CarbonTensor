import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HeroSection } from "@/components/landing/HeroSection";
import { ClaimsFaq } from "@/components/landing/ClaimsFaq";

describe("Landing HeroSection & ClaimsFaq", () => {
  it("renders Hero 2-line headline and toggles 3D hydrology preview between flooded and aerated", () => {
    render(<HeroSection />);

    expect(screen.getByText(/Measure paddy water levels\./i)).toBeInTheDocument();
    expect(screen.getByTestId("paddy-hydrology-fallback")).toBeInTheDocument();
    expect(screen.getAllByText("-15.0 cm").length).toBeGreaterThanOrEqual(1);

    fireEvent.click(screen.getByRole("button", { name: /Flooded \(\+5\.0 cm\)/i }));
    expect(screen.getAllByText("+5.0 cm").length).toBeGreaterThanOrEqual(1);
  });

  it("renders ClaimsFaq with first answer open and toggles subsequent answers", () => {
    render(<ClaimsFaq />);

    const buttons = screen.getAllByRole("button");
    expect(buttons[0]).toHaveAttribute("aria-expanded", "true");
    expect(buttons[1]).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(buttons[1]);
    expect(buttons[1]).toHaveAttribute("aria-expanded", "true");
    expect(buttons[0]).toHaveAttribute("aria-expanded", "false");
  });
});

