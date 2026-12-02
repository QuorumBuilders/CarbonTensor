import {
  IconAlertTriangle,
  IconCircleCheck,
  IconDroplet,
  IconArrowDown,
  IconRefresh,
} from "@tabler/icons-react";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function ProblemSection() {
  const awdCycle = [
    {
      step: "01",
      title: "Shallow Flood (+5.0 cm)",
      detail: "Supports early rice establishment and weed control.",
      icon: IconDroplet,
    },
    {
      step: "02",
      title: "Aerobic Drawdown (-15.0 cm)",
      detail: "Pani pipe confirms root oxygenation, halting anaerobic methane.",
      icon: IconArrowDown,
    },
    {
      step: "03",
      title: "Timed Re-Flood (+5.0 cm)",
      detail: "Automated schedule prevents crop stress and cuts diesel pumping.",
      icon: IconRefresh,
    },
  ];

  return (
    <section
      id="problem"
      className="py-16 sm:py-20 bg-card border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        <Reveal className="max-w-3xl flex flex-col gap-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground leading-[1.2]">
            Cooperative aggregation makes smallholder audits financially viable.
          </h2>
          <p className="text-base font-normal text-muted-foreground leading-relaxed">
            Typical rice parcels in Northern Nigeria span 1 to 2 hectares. Standalone VVB verification costs lock individual growers out until parcels are pooled under union governance.
          </p>
        </Reveal>

        {/* Flat Hairline Comparison (No card-in-card clutter) */}
        <Reveal
          delayMs={70}
          className="grid grid-cols-1 md:grid-cols-2 border border-border rounded-card bg-background divide-y md:divide-y-0 md:divide-x divide-border"
        >
          <div className="p-6 sm:p-7 flex flex-col justify-between gap-5 transition-brand hover:bg-muted/40">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between pb-3 border-b border-border text-xs font-mono">
                <span className="text-status-error-fg uppercase">Standalone Smallholder</span>
                <span className="text-status-error-fg">Locked Out</span>
              </div>
              <h3 className="text-lg font-medium text-foreground">
                Individual parcels cannot absorb registry fees
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Independent VVB site visits and boundary legal checks cost thousands of dollars per audit—exceeding seasonal carbon proceeds for a 1.5 ha paddy.
              </p>
            </div>
            <div className="pt-3 border-t border-border flex items-center gap-2 text-xs font-mono text-status-error-fg">
              <IconAlertTriangle size={15} stroke={1.5} className="shrink-0" />
              <span>$3,000–$8,000 standalone audit barrier per farm</span>
            </div>
          </div>

          <div className="p-6 sm:p-7 flex flex-col justify-between gap-5 bg-brand-muted/20 transition-brand hover:bg-brand-muted/35">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between pb-3 border-b border-border text-xs font-mono">
                <span className="text-brand uppercase">Cooperative Cohort Pooling</span>
                <span className="text-brand">Kebbi Union</span>
              </div>
              <h3 className="text-lg font-medium text-foreground">
                Shared telemetry and unified audit dossiers
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Aggregating 380 plots across 3,420 ha amortizes MRV verification across the entire union while preserving plot-level water accountability.
              </p>
            </div>
            <div className="pt-3 border-t border-border flex items-center gap-2 text-xs font-mono text-brand">
              <IconCircleCheck size={15} stroke={1.5} className="shrink-0" />
              <span>70% of verified net proceeds pass directly to farmers</span>
            </div>
          </div>
        </Reveal>

        {/* 3-Step AWD Agronomic Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 border border-border rounded-card divide-y md:divide-y-0 md:divide-x divide-border bg-card">
          {awdCycle.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.step}
                delayMs={idx * 70}
                distancePx={10}
                className="group p-5 flex flex-col gap-2 transition-brand hover:bg-muted/40"
              >
                <div className="flex items-center justify-between text-xs font-mono text-subtle">
                  <span>STEP {item.step}</span>
                  <Icon
                    size={15}
                    stroke={1.5}
                    className="text-brand transition-transform duration-fast group-hover:scale-110"
                  />
                </div>
                <div className="text-sm font-medium text-foreground">{item.title}</div>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.detail}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
