"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { IconArrowRight, IconShieldCheck, IconCheck } from "@tabler/icons-react";
import { PaddyHydrology3D } from "@/components/three/PaddyHydrology3D";
import { AnimatedNumber } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

function delayStyle(ms: number): CSSProperties {
  return { "--enter-delay": `${ms}ms` } as CSSProperties;
}

export function HeroSection() {
  const [previewDepthCm, setPreviewDepthCm] = useState(-15.0);
  const isFlooded = previewDepthCm > 0;

  return (
    <section
      id="platform"
      className="relative overflow-hidden bg-background pt-14 sm:pt-20 pb-0 border-b border-border"
    >
      {/* Subtle Architectural Blueprint Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(11,77,37,0.06)_0%,transparent_65%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-5">
          <h1
            className="animate-hero-item text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground leading-[1.15]"
            style={delayStyle(0)}
          >
            Measure paddy water levels.
            <span className="block text-brand">
              Verify methane reduction for seasonal dividends.
            </span>
          </h1>

          <p
            className="animate-hero-item text-base sm:text-lg font-normal text-muted-foreground leading-relaxed max-w-2xl"
            style={delayStyle(70)}
          >
            CarbonTensor helps Nigerian rice cooperatives log water table depth, package auditable MRV evidence for carbon registries, and distribute proceeds directly to smallholder bank accounts.
          </p>

          <div
            className="animate-hero-item flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto pt-1"
            style={delayStyle(130)}
          >
            <Link
              href="/dashboard"
              className="group w-full sm:w-auto h-11 px-6 rounded-control text-xs font-medium text-brand-foreground bg-brand hover:bg-brand-hover transition-brand flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              <span>View Cooperative Dashboard</span>
              <IconArrowRight
                size={15}
                stroke={1.5}
                className="group-hover:translate-x-1 transition-transform duration-fast"
              />
            </Link>

            <a
              href="#problem"
              className="w-full sm:w-auto h-11 px-6 rounded-control text-xs font-medium text-foreground bg-card border border-border hover:bg-muted transition-brand flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <span>Explore Agronomic Method</span>
            </a>
          </div>

          <div
            className="animate-hero-item flex items-center justify-center gap-2 text-xs font-mono text-subtle"
            style={delayStyle(190)}
          >
            <IconShieldCheck size={15} stroke={1.5} className="text-brand shrink-0" />
            <span>Access Bank Sandbox (Simulated) • Avoided emissions qualified as tCO₂e (est.)</span>
          </div>
        </div>

        {/* Peeking Interactive Product Frame */}
        <div
          className="animate-hero-item mt-12 sm:mt-16 max-w-5xl mx-auto rounded-t-card border border-b-0 border-border bg-card p-4 sm:p-6"
          style={delayStyle(260)}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-border text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-pill bg-brand animate-pulse" />
              <span className="font-medium text-foreground">
                Kebbi Green Rice Growers Union • Argungu Basin D1
              </span>
            </div>

            <div className="flex items-center gap-1.5 bg-muted p-1 rounded-control border border-border">
              <button
                type="button"
                onClick={() => setPreviewDepthCm(-15.0)}
                className={cn(
                  "px-2.5 py-1 rounded-control text-[11px] font-medium transition-brand cursor-pointer",
                  !isFlooded
                    ? "bg-card text-brand border border-border"
                    : "text-muted-foreground hover:text-foreground border border-transparent"
                )}
              >
                Aerated (-15.0 cm)
              </button>
              <button
                type="button"
                onClick={() => setPreviewDepthCm(5.0)}
                className={cn(
                  "px-2.5 py-1 rounded-control text-[11px] font-medium transition-brand cursor-pointer",
                  isFlooded
                    ? "bg-card text-accent border border-border"
                    : "text-muted-foreground hover:text-foreground border border-transparent"
                )}
              >
                Flooded (+5.0 cm)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7">
              <PaddyHydrology3D
                waterLevelCm={previewDepthCm}
                plotId="plot-001"
                radarState={isFlooded ? "WET" : "DRY"}
                interactive
                onDepthChange={setPreviewDepthCm}
              />
            </div>

            <div className="lg:col-span-5 rounded-control border border-border bg-background p-4 flex flex-col justify-between gap-4 text-xs">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-2 border-b border-border font-mono">
                  <span className="text-muted-foreground">Cluster Telemetry Summary</span>
                  <span className="text-brand inline-flex items-center gap-1">
                    <IconCheck size={13} stroke={1.5} />
                    AMS-III.H
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 font-mono">
                  <div className="p-3 rounded-control bg-card border border-border transition-brand hover:border-brand/40">
                    <div className="text-[10px] text-subtle">Enrolled Area</div>
                    <div className="text-base font-medium text-foreground tabular-nums mt-0.5">
                      3,420 ha
                    </div>
                  </div>
                  <div className="p-3 rounded-control bg-card border border-border transition-brand hover:border-brand/40">
                    <div className="text-[10px] text-subtle">Avoided Methane</div>
                    <div className="text-base font-medium text-brand tabular-nums mt-0.5">
                      18,400 tCO₂e (est.)
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-control bg-card border border-border flex flex-col gap-1.5 font-mono">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-muted-foreground">Active Datum Depth:</span>
                    <AnimatedNumber
                      value={previewDepthCm}
                      decimals={1}
                      signed
                      suffix=" cm"
                      className={cn(
                        "font-medium transition-brand",
                        isFlooded ? "text-accent" : "text-brand"
                      )}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-muted-foreground">Sentinel-1 Radar Check:</span>
                    <span className="text-brand">Sample Verified</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-muted-foreground">Farmer Pool (70%):</span>
                    <span className="text-foreground tabular-nums">₦84.16M (est.)</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-border text-[11px] font-mono text-subtle">
                Drag the 3D cutaway or toggle depth above to inspect AWD root-zone aeration.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
