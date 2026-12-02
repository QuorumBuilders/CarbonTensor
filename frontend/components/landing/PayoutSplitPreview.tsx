import {
  IconBuildingBank,
  IconBuildingCommunity,
  IconCpu,
  IconDeviceMobile,
} from "@tabler/icons-react";
import { Reveal, ScaleBar } from "@/components/motion/MotionPrimitives";

export function PayoutSplitPreview() {
  return (
    <section
      id="payout-split"
      className="py-16 sm:py-20 bg-card border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <Reveal className="max-w-3xl flex flex-col gap-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground leading-[1.2]">
            Transparent carbon proceeds settled directly to producer accounts.
          </h2>
          <p className="text-base font-normal text-muted-foreground leading-relaxed">
            Every verified Naira disbursement links back to parcel boundaries, piezometer records, and smallholder feature-phone SMS/USSD confirmations.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 70/15/15 Split Bar + Breakdown (8 cols) */}
          <Reveal delayMs={60} className="lg:col-span-8 flex">
            <div className="w-full rounded-card border border-border bg-background p-6 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border text-xs font-mono">
                  <span className="text-muted-foreground uppercase">70 / 15 / 15 Cohort Split</span>
                  <span className="text-brand">Access Bank Sandbox (Simulated)</span>
                </div>

                <ScaleBar className="w-full h-10 rounded-control overflow-hidden flex border border-border bg-card">
                  <div
                    style={{ width: "70%" }}
                    className="bg-brand flex items-center justify-center text-brand-foreground text-xs font-mono font-medium"
                  >
                    70% FARMERS
                  </div>
                  <div
                    style={{ width: "15%" }}
                    className="bg-brand-hover flex items-center justify-center text-brand-foreground text-xs font-mono font-medium border-l border-card/25"
                  >
                    15% COOP
                  </div>
                  <div
                    style={{ width: "15%" }}
                    className="bg-accent flex items-center justify-center text-accent-foreground text-xs font-mono font-medium border-l border-card/25"
                  >
                    15% MRV
                  </div>
                </ScaleBar>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-3.5 rounded-control bg-card border border-border flex flex-col gap-1.5 transition-brand hover:border-brand/40">
                  <div className="flex items-center justify-between font-mono text-brand">
                    <span>70% Farmers</span>
                    <IconBuildingBank size={15} stroke={1.5} />
                  </div>
                  <div className="font-mono font-medium text-foreground tabular-nums">
                    ₦58,912,000 (est.)
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Direct pass-through for canal gate management and AWD drainage discipline.
                  </p>
                </div>

                <div className="p-3.5 rounded-control bg-card border border-border flex flex-col gap-1.5 transition-brand hover:border-brand/40">
                  <div className="flex items-center justify-between font-mono text-foreground">
                    <span>15% Cooperative</span>
                    <IconBuildingCommunity size={15} stroke={1.5} className="text-brand" />
                  </div>
                  <div className="font-mono font-medium text-foreground tabular-nums">
                    ₦12,624,000 (est.)
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Union fund for solar pumps, certified FARO seeds, and field agents.
                  </p>
                </div>

                <div className="p-3.5 rounded-control bg-card border border-border flex flex-col gap-1.5 transition-brand hover:border-brand/40">
                  <div className="flex items-center justify-between font-mono text-accent">
                    <span>15% MRV Ops</span>
                    <IconCpu size={15} stroke={1.5} />
                  </div>
                  <div className="font-mono font-medium text-foreground tabular-nums">
                    ₦12,624,000 (est.)
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Sensor maintenance, Sentinel-1 ingestion, and VVB audit compilation.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Feature-Phone USSD (*384*22#) Parity Schematic (4 cols) */}
          <Reveal delayMs={140} className="lg:col-span-4 flex">
            <div className="w-full rounded-card border border-border bg-background p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-border text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 text-foreground font-medium">
                  <IconDeviceMobile size={15} stroke={1.5} className="text-brand" />
                  Feature-Phone USSD
                </span>
                <span className="text-subtle">*384*22#</span>
              </div>

              <div className="rounded-control bg-brand-muted/70 border border-brand/25 p-4 font-mono text-xs text-foreground flex flex-col gap-2">
                <div className="text-[10px] uppercase text-brand pb-1 border-b border-brand/20">
                  [ ACCESS BANK SANDBOX SMS ]
                </div>
                <div className="tabular-nums font-medium">CR: NGN 45,000.00 (est.)</div>
                <div className="text-[11px] text-muted-foreground">
                  Desc: CarbonTensor AWD Dividend • Plot-001 (Usman Bello)
                </div>
                <div className="text-[10px] text-subtle pt-1 border-t border-brand/20">
                  4 dry cycles verified. Zero smartphone required.
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                Smallholders receive irrigation alerts and settlement receipts directly on basic GSM handsets.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
