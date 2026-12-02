"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { PortalShell } from "@/components/shared/PortalShell";
import { PortalBreadcrumbHeader } from "@/components/shared/PortalBreadcrumbHeader";
import { EvidencePackageCard } from "@/components/verifier/EvidencePackageCard";
import { EvidencePreviewModal } from "@/components/verifier/EvidencePreviewModal";
import { AnomalyQueueTable } from "@/components/verifier/AnomalyQueueTable";
import { SatelliteCrossCheckCard } from "@/components/verifier/SatelliteCrossCheckCard";
import { ExportEvidenceModal } from "@/components/verifier/ExportEvidenceModal";
import { Button } from "@/components/ui/button";
import { IconDownload, IconCoins, IconFileCheck, IconSatellite } from "@tabler/icons-react";

export default function VerifierPortalPage() {
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);

  useEffect(() => {
    const handleOpenAuditPack = () => setIsExportModalOpen(true);
    const handleOpenEvidencePreview = () => setIsPreviewModalOpen(true);

    window.addEventListener("carbontensor:open-audit-pack", handleOpenAuditPack);
    window.addEventListener("carbontensor:open-evidence-preview", handleOpenEvidencePreview);

    return () => {
      window.removeEventListener("carbontensor:open-audit-pack", handleOpenAuditPack);
      window.removeEventListener("carbontensor:open-evidence-preview", handleOpenEvidencePreview);
    };
  }, []);

  return (
    <PortalShell
      roleBadge="Field Verifier"
      cooperativeName="Kebbi Green Rice Growers Union"
    >
      <div className="flex flex-col gap-6">
        <PortalBreadcrumbHeader
          breadcrumb="MRV Verifier Audit"
          title="Independent Verifier MRV Audit Portal"
          description="Reconcile rejected piezometer telemetry, review Sentinel-1 Synthetic Aperture Radar cross-checks, and export tamper-evident evidence dossiers."
          meta="ISO 14064-2 • UNFCCC AMS-III.H"
          tabs={[
            { label: "Spatial & Plots", href: "/dashboard" },
            { label: "MRV Verifier Audit", href: "/verifier", active: true },
            { label: "Finance & Payouts", href: "/finance" },
          ]}
          actions={
            <>
              <Link
                href="/finance"
                className="h-8 px-3 rounded-control border border-border bg-card hover:bg-muted text-xs font-medium text-foreground inline-flex items-center gap-1.5 transition-brand"
              >
                <IconCoins size={14} stroke={1.5} />
                <span>Review Payout Pool</span>
              </Link>
              <Button
                variant="accent"
                size="sm"
                onClick={() => setIsExportModalOpen(true)}
              >
                <IconDownload size={14} stroke={1.5} />
                <span>Export Audit Pack</span>
              </Button>
            </>
          }
        />

        {/* Compact Inline Audit Summary Strip */}
        <div className="rounded-card border border-border bg-card px-4 py-3 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono tabular-nums">
            <div>
              <span className="text-subtle mr-1.5">Verified Plots:</span>
              <span className="font-medium text-brand">3 / 5 (60%)</span>
            </div>
            <div>
              <span className="text-subtle mr-1.5">Flagged Anomalies:</span>
              <span className="font-medium text-status-error-fg">2 Active</span>
            </div>
            <div>
              <span className="text-subtle mr-1.5">Audited Volume:</span>
              <span className="font-medium text-foreground">18,400 tCO₂e (est.)</span>
            </div>
          </div>
          <span className="text-[11px] font-mono text-subtle">
            Sentinel-1 Radar Cross-Check (Sample)
          </span>
        </div>

        {/* Primary Surface: Anomaly Flag Queue */}
        <section id="anomalies" aria-label="MRV Anomaly Flag Queue">
          <AnomalyQueueTable />
        </section>

        {/* Supporting Surfaces: Radar Cross-Check & Evidence Package */}
        <section id="radar" aria-label="Remote Sensing Sentinel-1 Radar Cross-Check">
          <SatelliteCrossCheckCard />
        </section>

        <section id="dossier" aria-label="Registry-Ready MRV Evidence Package">
          <EvidencePackageCard onPreviewClick={() => setIsPreviewModalOpen(true)} />
        </section>

        <div className="bg-card border border-border rounded-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <IconFileCheck size={15} stroke={1.5} className="text-brand shrink-0" />
            <span>
              Baseline calculated under UNFCCC AMS-III.H &amp; Verra VM0042 guidelines for rice cultivation.
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-subtle shrink-0">
            <IconSatellite size={14} stroke={1.5} className="text-accent" />
            <span>Sentinel-1 Radar Cross-Check (Sample)</span>
          </div>
        </div>
      </div>

      <EvidencePreviewModal
        isOpen={isPreviewModalOpen}
        onClose={() => setIsPreviewModalOpen(false)}
      />

      <ExportEvidenceModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />
    </PortalShell>
  );
}
