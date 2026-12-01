import Link from "next/link";
import {
  IconLeaf,
  IconShieldCheck,
  IconArrowLeft,
  IconBuildingCommunity,
  IconSatellite,
  IconDeviceMobile,
} from "@tabler/icons-react";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  const roles = [
    {
      title: "Cooperative Admin",
      detail: "Enroll GIS rice plots, monitor 30-day piezometer telemetry, and manage cohort rosters.",
      icon: IconBuildingCommunity,
    },
    {
      title: "Independent Verifier (VVB)",
      detail: "Audit flagged telemetry anomalies against Sentinel-1 SAR passes and export JSON/CSV dossiers.",
      icon: IconSatellite,
    },
    {
      title: "Smallholder Farmer",
      detail: "Receive AWD drainage schedules via SMS/USSD (*384*22#) and 70% dividend pass-through.",
      icon: IconDeviceMobile,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background text-foreground">
      {/* Left Architectural MRV Context Rail */}
      <aside className="hidden lg:flex lg:w-[44%] bg-chrome text-brand-foreground p-10 xl:p-14 flex-col justify-between border-r border-border">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="size-8 rounded-control bg-brand flex items-center justify-center text-brand-foreground border border-brand-foreground/20">
              <IconLeaf size={17} stroke={1.5} />
            </div>
            <span className="font-medium text-base tracking-tight">CarbonTensor</span>
          </Link>
          <span className="px-2.5 py-0.5 rounded-pill text-[10px] font-mono uppercase tracking-wider bg-brand/60 border border-brand-foreground/20">
            Kebbi AWD Cohort
          </span>
        </div>

        <div className="flex flex-col gap-6 max-w-md">
          <div className="flex flex-col gap-2">
            <div className="text-xs font-mono uppercase tracking-wider text-brand-muted">
              KGG-COOP-2024-NG-049 • Argungu Basin
            </div>
            <h2 className="text-2xl font-medium tracking-tight leading-snug">
              Auditable water-table telemetry and transparent carbon settlements.
            </h2>
          </div>

          <div className="border-t border-brand-foreground/15 divide-y divide-brand-foreground/15">
            {roles.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.title} className="py-4 flex items-start gap-3">
                  <div className="size-8 rounded-control bg-brand/70 border border-brand-foreground/15 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={16} stroke={1.5} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <div className="text-sm font-medium">{r.title}</div>
                    <p className="text-xs text-brand-foreground/75 leading-relaxed">
                      {r.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-6 border-t border-brand-foreground/15 flex items-center justify-between text-[11px] font-mono text-brand-foreground/70">
          <span className="inline-flex items-center gap-1.5">
            <IconShieldCheck size={14} stroke={1.5} />
            Access Bank Sandbox (Simulated)
          </span>
          <span>tCO₂e (est.)</span>
        </div>
      </aside>

      {/* Right Form Panel */}
      <main className="flex-1 min-h-screen flex flex-col justify-between p-6 sm:p-10 lg:p-14 bg-background">
        <div className="flex items-center justify-between pb-5 border-b border-border">
          <Link href="/" className="lg:hidden flex items-center gap-2">
            <div className="size-8 rounded-control bg-brand flex items-center justify-center text-brand-foreground">
              <IconLeaf size={17} stroke={1.5} />
            </div>
            <span className="font-medium text-base tracking-tight text-foreground">
              CarbonTensor
            </span>
          </Link>

          <Link
            href="/"
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-mono font-medium text-muted-foreground hover:text-foreground transition-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-control"
          >
            <IconArrowLeft size={14} stroke={1.5} />
            <span>Return to Landing</span>
          </Link>
        </div>

        <div className="py-8 max-w-lg w-full mx-auto flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground leading-[1.2]">
              {title}
            </h1>
            <p className="text-sm font-normal text-muted-foreground leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="bg-card rounded-card border border-border p-6 sm:p-7">
            {children}
          </div>
        </div>

        <div className="pt-5 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-subtle font-mono">
          <span>Access Bank Sandbox (Simulated) • Sentinel-1 Radar Cross-Check (Sample)</span>
          <span>© 2026 CarbonTensor</span>
        </div>
      </main>
    </div>
  );
}
