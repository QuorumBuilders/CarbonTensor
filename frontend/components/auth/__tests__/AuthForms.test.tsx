import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LoginForm } from "@/components/auth/LoginForm";
import { RegisterForm } from "@/components/auth/RegisterForm";

const pushMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
  useSearchParams: () => new URLSearchParams(),
}));

describe("Auth Forms", () => {
  it("renders LoginForm with demo persona presets and validates empty submit", () => {
    render(<LoginForm />);

    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: /Sign In to Portal/i }));
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("switches between Farmer and Cooperative tabs in RegisterForm", () => {
    render(<RegisterForm />);

    expect(screen.getByLabelText(/Legal Name/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /Cooperative Union/i }));
    expect(screen.getByLabelText(/Cooperative Name/i)).toBeInTheDocument();
  });
});
