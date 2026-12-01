import Link from "next/link";
import { IconLeaf, IconShieldCheck, IconMapPin } from "@tabler/icons-react";

export function LandingFooter() {
  return (
    <footer id="about" className="bg-chrome text-brand-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-brand-foreground/15">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="size-8 rounded-control bg-brand flex items-center justify-center text-brand-foreground border border-brand-foreground/20">
                <IconLeaf size={17} stroke={1.5} />
              </div>
              <span className="font-medium text-base tracking-tight">CarbonTensor</span>
            </div>
            <p className="text-xs text-brand-foreground/75 leading-relaxed">
              Digital MRV and climate finance infrastructure for aggregated smallholder rice farming.
            </p>
            <div className="text-[11px] font-mono text-brand-foreground/65 flex flex-col gap-1 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <IconShieldCheck size={13} stroke={1.5} />
                Access Bank Sandbox (Simulated)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <IconMapPin size={13} stroke={1.5} />
                Kebbi State AWD Cohort, Nigeria
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <h4 className="text-xs font-mono font-medium uppercase tracking-wider text-brand-foreground/80">
              Monitoring &amp; MRV
            </h4>
            <ul className="flex flex-col gap-2 text-xs text-brand-foreground/75">
              <li><Link href="/dashboard" className="hover:text-brand-foreground">Cooperative Dashboard</Link></li>
              <li><Link href="/dashboard#map" className="hover:text-brand-foreground">GIS Parcel Map</Link></li>
              <li><Link href="/dashboard#telemetry" className="hover:text-brand-foreground">Water Level Telemetry</Link></li>
              <li><Link href="/design-system" className="hover:text-brand-foreground">Design System</Link></li>
            </ul>
          </div>

          <div className="flex flex-col gap-2.5">
            <h4 className="text-xs font-mono font-medium uppercase tracking-wider text-brand-foreground/80">
              Audit &amp; Finance
            </h4>
            <ul className="flex flex-col gap-2 text-xs text-brand-foreground/75">
              <li><Link href="/verifier" className="hover:text-brand-foreground">Independent Verifier Portal</Link></li>
              <li><Link href="/verifier#radar" className="hover:text-brand-foreground">Sentinel-1 Radar Check</Link></li>
              <li><Link href="/finance" className="hover:text-brand-foreground">Settlement Ledger</Link></li>
              <li><Link href="/dashboard?modal=ussd" className="hover:text-brand-foreground">Feature-Phone USSD (*384#)</Link></li>
            </ul>
          </div>

          <div className="flex flex-col gap-2.5">
            <h4 className="text-xs font-mono font-medium uppercase tracking-wider text-brand-foreground/80">
              Standards
            </h4>
            <ul className="flex flex-col gap-2 text-xs text-brand-foreground/75">
              <li>UNFCCC AMS-III.H</li>
              <li>Verra VM0042 Rice</li>
              <li>ISO 14064-2 Accounting</li>
              <li>Carbon metrics as tCO₂e (est.)</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-brand-foreground/65">
          <span>© 2026 CarbonTensor • Kebbi State AWD Cohort</span>
          <span>Sentinel-1 Radar Cross-Check (Sample)</span>
        </div>
      </div>
    </footer>
  );
}
