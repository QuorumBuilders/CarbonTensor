import {
  IconCpu,
  IconSatellite,
  IconBuildingCommunity,
  IconCoins,
} from "@tabler/icons-react";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-20 bg-background border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <Reveal className="max-w-3xl flex flex-col gap-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground leading-[1.2]">
            From field water observation to bank settlement.
          </h2>
          <p className="text-base font-normal text-muted-foreground leading-relaxed">
            Ground piezometer measurements, Sentinel-1 radar checks, and cooperative governance connect into one auditable MRV pipeline.
          </p>
        </Reveal>

        {/* Asymmetric 4-Tile Bento Grid with UI/SVG Schematics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Tile 1: Ground Telemetry (7 cols) */}
          <Reveal delayMs={40} className="lg:col-span-7 flex">
            <div className="w-full rounded-card border border-border bg-card p-6 flex flex-col justify-between gap-5 transition-brand hover:border-brand/40">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-3 border-b border-border text-xs font-mono text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <IconCpu size={15} stroke={1.5} className="text-brand" />
                    Ground Telemetry
                  </span>
                  <span className="text-brand">6h Cadence</span>
                </div>
                <h3 className="text-lg font-medium text-foreground">
                  Perforated sensor pipes log water depth every 6 hours.
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Solar pressure transducers inside perforated PVC Pani pipes capture natural percolation without manual paper logbooks.
                </p>
                <div className="grid grid-cols-4 gap-2 pt-2 font-mono text-center text-xs">
                  {[
                    { t: "06:00", d: "-4.2 cm", ok: false },
                    { t: "12:00", d: "-9.8 cm", ok: false },
                    { t: "18:00", d: "-15.1 cm", ok: true },
                    { t: "00:00", d: "+4.8 cm", ok: false },
                  ].map((pt) => (
                    <div
                      key={pt.t}
                      className={
                        pt.ok
                          ? "p-2.5 rounded-control bg-status-success-bg border border-status-success-fg/25 text-status-success-fg transition-brand"
                          : "p-2.5 rounded-control bg-background border border-border text-foreground transition-brand hover:border-brand/30"
                      }
                    >
                      <div className="text-[10px] text-subtle">{pt.t}</div>
                      <div className="font-medium tabular-nums mt-0.5">{pt.d}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-3 border-t border-border text-xs font-mono text-subtle flex items-center justify-between">
                <span>Safe Aeration Target: -15.0 cm</span>
                <span>Channel: KB-ARG-042</span>
              </div>
            </div>
          </Reveal>

          {/* Tile 2: Sentinel-1 SAR (5 cols) */}
          <Reveal delayMs={110} className="lg:col-span-5 flex">
            <div className="w-full rounded-card border border-border bg-card p-6 flex flex-col justify-between gap-5 transition-brand hover:border-brand/40">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-3 border-b border-border text-xs font-mono text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <IconSatellite size={15} stroke={1.5} className="text-accent" />
                    Remote Sensing
                  </span>
                  <span>12-Day Orbit</span>
                </div>
                <h3 className="text-lg font-medium text-foreground">
                  Sentinel-1 SAR cross-checks field inundation from orbit.
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Cloud-penetrating C-band radar backscatter flags discrepancies between reported dry soil and standing surface water.
                </p>
                <div className="p-3 rounded-control bg-background border border-border flex flex-col gap-2 font-mono text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">In-Situ Sensor:</span>
                    <span className="text-brand">DRY (-11.5 cm)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Sentinel-1 Sample:</span>
                    <span className="text-accent">WET (-11.2 dB)</span>
                  </div>
                </div>
              </div>
              <div className="pt-3 border-t border-border text-xs font-mono text-subtle">
                Sentinel-1 Radar Cross-Check (Sample)
              </div>
            </div>
          </Reveal>

          {/* Tile 3: Cooperative Aggregation (5 cols) */}
          <Reveal delayMs={80} className="lg:col-span-5 flex">
            <div className="w-full rounded-card border border-border bg-card p-6 flex flex-col justify-between gap-5 transition-brand hover:border-brand/40">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-3 border-b border-border text-xs font-mono text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <IconBuildingCommunity size={15} stroke={1.5} className="text-brand" />
                    Union Governance
                  </span>
                  <span>Argungu Cluster</span>
                </div>
                <h3 className="text-lg font-medium text-foreground">
                  GIS parcel boundaries unified in one cooperative ledger.
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  GPS-mapped polygons link smallholder NIN/BVN identity records directly to shared irrigation drainage schedules.
                </p>
              </div>
              <div className="pt-3 border-t border-border text-xs font-mono text-subtle tabular-nums">
                380 plots aggregated • 3,420 ha (est.)
              </div>
            </div>
          </Reveal>

          {/* Tile 4: Tamper-Evident Dossier & Settlement (7 cols) */}
          <Reveal delayMs={150} className="lg:col-span-7 flex">
            <div className="w-full rounded-card border border-border bg-card p-6 flex flex-col justify-between gap-5 transition-brand hover:border-brand/40">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-3 border-b border-border text-xs font-mono text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <IconCoins size={15} stroke={1.5} className="text-brand" />
                    Evidence &amp; Settlement
                  </span>
                  <span>SHA-256 Digest</span>
                </div>
                <h3 className="text-lg font-medium text-foreground">
                  Auditable MRV dossiers unlock 70/15/15 dividend pass-through.
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Verified cultivation cycles compile into ISO 14064-2 JSON/CSV packages, routing simulated settlement proceeds across farmer, union, and MRV tiers.
                </p>
                <div className="p-3 rounded-control bg-background border border-border font-mono text-[11px] text-muted-foreground truncate">
                  Digest: e7b91d2c48f80459a997862f1c834928f5c35e98214227183e9b11ca0e58fa21
                </div>
              </div>
              <div className="pt-3 border-t border-border text-xs font-mono text-subtle">
                70% Farmer • 15% Cooperative • 15% MRV Operations
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
