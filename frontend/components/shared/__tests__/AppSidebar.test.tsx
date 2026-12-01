import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AppSidebar } from "@/components/shared/AppSidebar";

const pushMock = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard",
  useRouter: () => ({ push: pushMock }),
}));

describe("AppSidebar (Custom Light Navigation Shell)", () => {
  it("renders uppercase group labels, active 3px left indicator, and pinned footer controls", () => {
    render(
      <AppSidebar
        isCollapsed={false}
        onToggleCollapse={vi.fn()}
        cooperativeName="Kebbi Green Rice Growers Union"
      />
    );

    expect(screen.getByText("Workspaces")).toBeInTheDocument();
    expect(screen.getByText("MRV Audit")).toBeInTheDocument();
    expect(screen.getByText("System")).toBeInTheDocument();

    const activeLink = screen.getByRole("link", { name: /Cooperative Hub/i });
    expect(activeLink).toHaveAttribute("aria-current", "page");
    expect(screen.getByTestId("active-edge-indicator")).toBeInTheDocument();

    expect(screen.getByRole("link", { name: /Design System/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Switch Persona/i })).toBeInTheDocument();
  });

  it("allows switching persona to Field Verifier and navigates to /verifier", () => {
    render(
      <AppSidebar
        isCollapsed={false}
        onToggleCollapse={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /Switch Persona/i }));
    const verifierBtn = screen.getByRole("button", { name: /Auditor \(Staff\)/i });
    fireEvent.click(verifierBtn);

    expect(pushMock).toHaveBeenCalledWith("/verifier");
  });

  it("invokes onToggleCollapse when collapse button is clicked", () => {
    const onToggle = vi.fn();
    render(<AppSidebar isCollapsed={false} onToggleCollapse={onToggle} />);

    fireEvent.click(screen.getByRole("button", { name: /Collapse sidebar/i }));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });
});
