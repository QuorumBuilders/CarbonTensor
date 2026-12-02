import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function ClosingCtaSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 bg-card border-b border-border">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(11,77,37,0.06)_0%,transparent_65%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-25 pointer-events-none" />

      <Reveal className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-5">
        <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground leading-[1.2]">
          Ready to inspect the Kebbi cooperative telemetry and audit dossier?
        </h2>
        <p className="text-base font-normal text-muted-foreground leading-relaxed max-w-xl">
          Open the live workspace to explore GIS plot boundaries, 3D hydrology cutaways, and Access Bank Sandbox settlement logs.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <Link
            href="/dashboard"
            className="group w-full sm:w-auto h-11 px-6 rounded-control text-xs font-medium text-brand-foreground bg-brand hover:bg-brand-hover transition-brand inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            <span>Open Cooperative Dashboard</span>
            <IconArrowRight
              size={15}
              stroke={1.5}
              className="group-hover:translate-x-1 transition-transform duration-fast"
            />
          </Link>
          <Link
            href="/verifier"
            className="w-full sm:w-auto h-11 px-6 rounded-control text-xs font-medium text-foreground bg-background border border-border hover:bg-muted transition-brand inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <span>Review Verifier Dossier</span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
