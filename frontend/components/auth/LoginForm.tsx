"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  IconEye,
  IconEyeOff,
  IconArrowRight,
  IconCheck,
} from "@tabler/icons-react";
import { api } from "@/lib/api/endpoints";
import { DEMO_PERSONAS, setStoredSession } from "@/lib/mock-data";
import type { PersonaRole } from "@/types";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel, Input } from "@/components/ui/field";
import { cn } from "@/lib/utils";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedPersona, setSelectedPersona] = useState<PersonaRole>("cooperative");

  const handleQuickFill = (role: PersonaRole) => {
    setError(null);
    setSelectedPersona(role);
    setEmail(DEMO_PERSONAS[role].email);
    setPassword("demo-password-2026");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setError("Enter a valid cooperative or verifier email address.");
      return;
    }
    if (!password) {
      setError("Enter your password or select a demo preset above.");
      return;
    }

    setLoading(true);
    try {
      const emailLower = trimmedEmail.toLowerCase();
      let effectiveRole: PersonaRole = selectedPersona;
      if (
        emailLower.includes("verifier") ||
        emailLower.includes("audit") ||
        emailLower.includes("staff")
      ) {
        effectiveRole = "staff";
      } else if (
        emailLower.includes("usman") ||
        emailLower.includes("farmer") ||
        emailLower.includes("argungu")
      ) {
        effectiveRole = "farmer";
      } else if (emailLower.includes("coop") || emailLower.includes("admin")) {
        effectiveRole = "cooperative";
      }

      setStoredSession(effectiveRole);
      try {
        await api.auth.login({ email: trimmedEmail, password });
      } catch {
        // Mock fallback session
      }
      router.push(DEMO_PERSONAS[effectiveRole].destination);
    } catch {
      setError("Invalid credentials. Please verify your email or select a demo preset.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="p-3 bg-muted border border-border rounded-control flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
          <span className="font-medium text-foreground inline-flex items-center gap-1.5">
            <IconCheck size={14} stroke={1.5} className="text-brand" />
            Evaluation Presets
          </span>
          <span className="text-subtle">1-click fill</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
          {[
            { role: "cooperative" as const, label: "Coop Admin" },
            { role: "staff" as const, label: "Field Verifier" },
            { role: "farmer" as const, label: "Farmer Wallet" },
          ].map((preset) => {
            const active =
              selectedPersona === preset.role &&
              email === DEMO_PERSONAS[preset.role].email;
            return (
              <button
                key={preset.role}
                type="button"
                onClick={() => handleQuickFill(preset.role)}
                className={cn(
                  "h-8 px-2.5 rounded-control border text-xs font-mono font-medium text-left transition-brand cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                  active
                    ? "bg-brand text-brand-foreground border-brand"
                    : "bg-card text-foreground border-border hover:bg-background"
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <div className="animate-view-enter">
          <FieldError>{error}</FieldError>
        </div>
      )}

      <FieldGroup>
        <Field invalid={Boolean(error && !email.includes("@"))}>
          <FieldLabel htmlFor="login-email">Work or Cooperative Email</FieldLabel>
          <Input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@kebbigreenrice.org"
            autoComplete="email"
          />
        </Field>

        <Field invalid={Boolean(error && !password)}>
          <FieldLabel htmlFor="login-password">Password</FieldLabel>
          <div className="relative">
            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              autoComplete="current-password"
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-brand cursor-pointer"
            >
              {showPassword ? (
                <IconEyeOff size={15} stroke={1.5} />
              ) : (
                <IconEye size={15} stroke={1.5} />
              )}
            </button>
          </div>
        </Field>
      </FieldGroup>

      <label className="inline-flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
        <input
          type="checkbox"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          className="rounded-control border-border accent-[var(--brand)]"
        />
        <span>Keep me signed in for 30 days</span>
      </label>

      <Button type="submit" variant="primary" size="lg" disabled={loading} className="group w-full">
        <span>{loading ? "Signing In..." : "Sign In to Portal"}</span>
        <IconArrowRight
          size={15}
          stroke={1.5}
          className="group-hover:translate-x-1 transition-transform duration-fast"
        />
      </Button>

      <div className="pt-2 border-t border-border text-center text-xs text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link href="/auth/register" className="text-brand font-medium hover:underline">
          Register a cooperative or plot
        </Link>
      </div>
    </form>
  );
}
