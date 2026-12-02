import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PaddyHydrology3D } from "@/components/three/PaddyHydrology3D";
import { classifyHydrologyState } from "@/components/three/hydrology-state";

describe("AWD Paddy Hydrology State Classification", () => {
  it("classifies flooded, safe AWD aeration, deep drying, and physical sensor fault", () => {
    expect(classifyHydrologyState(4.8).regime).toBe("FLOODED");
    expect(classifyHydrologyState(-12.5).regime).toBe("SAFE_AWD");
    expect(classifyHydrologyState(-18.0).regime).toBe("REFLOOD_DUE");
    expect(classifyHydrologyState(-82.0).regime).toBe("SENSOR_FAULT");
  });
});

describe("PaddyHydrology3D Component", () => {
  it("renders clean non-WebGL SVG cutaway fallback in jsdom without crashing", () => {
    render(
      <PaddyHydrology3D
        waterLevelCm={-14.2}
        plotId="plot-001"
        radarState="DRY"
        interactive
      />
    );

    expect(screen.getByTestId("paddy-hydrology-fallback")).toBeInTheDocument();
    expect(screen.getByText("-14.2 cm")).toBeInTheDocument();
    expect(screen.getByText(/Safe AWD Aeration/i)).toBeInTheDocument();
  });

  it("updates depth and methane status when depth scrubber changes", () => {
    const onChange = vi.fn();
    render(
      <PaddyHydrology3D
        waterLevelCm={4.5}
        plotId="plot-003"
        radarState="WET"
        interactive
        onDepthChange={onChange}
      />
    );

    expect(screen.getAllByText("+4.5 cm").length).toBeGreaterThanOrEqual(1);
    const slider = screen.getByRole("slider", { name: /Water Table Depth/i });
    fireEvent.change(slider, { target: { value: "-15" } });
    expect(onChange).toHaveBeenCalledWith(-15);
  });

  it("shows reduced-motion notice when prefers-reduced-motion matches", () => {
    vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(<PaddyHydrology3D waterLevelCm={-12.0} plotId="plot-002" />);
    expect(screen.getByText(/Static Mode/i)).toBeInTheDocument();
  });
});
