"use client";

import { useState } from "react";
import {
  IconFileCheck,
  IconCopy,
  IconCircleCheck,
  IconBook,
  IconLoader2,
  IconDownload,
} from "@tabler/icons-react";
import {
  generateMRVReport,
  downloadMRVReportJSON,
} from "@/lib/evidence-generator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface EvidencePackageCardProps {
  onPreviewClick: () => void;
  onDownloadClick?: () => void;
}

export function EvidencePackageCard({
  onPreviewClick,
  onDownloadClick,
}: EvidencePackageCardProps) {
  const [copiedHash, setCopiedHash] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<"idle" | "packaging" | "success">("idle");

  const report = generateMRVReport();
  const { report_data: rd } = report;

  const handleCopyHash = () => {
    navigator.clipboard.writeText(report.verification_hash);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  const handleDownload = () => {
    if (downloadStatus !== "idle") return;
    setDownloadStatus("packaging");
    setTimeout(() => {
      downloadMRVReportJSON(report);
      setDownloadStatus("success");
      onDownloadClick?.();
      setTimeout(() => setDownloadStatus("idle"), 3500);
    }, 450);
  };

  return (
    <div
      id="evidence-package-card"
      className="bg-card border border-border rounded-card overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-control bg-brand-muted text-brand flex items-center justify-center shrink-0">
            <IconFileCheck size={18} stroke={1.5} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base font-medium text-foreground tracking-tight">
                MRV Evidence Package
              </h2>
              <Badge status="PENDING_VVB_AUDIT" label="External VVB Review" />
            </div>
            <p className="text-xs font-mono text-subtle mt-0.5 tabular-nums">
              {report.version} • {report.monitoring_period.start_date} → {report.monitoring_period.end_date}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" onClick={onPreviewClick}>
            <IconBook size={14} stroke={1.5} />
            <span>Preview JSON</span>
          </Button>
          <Button
            variant="accent"
            size="sm"
            disabled={downloadStatus === "packaging"}
            onClick={handleDownload}
          >
            {downloadStatus === "packaging" ? (
              <>
                <IconLoader2 size={14} stroke={1.5} className="animate-spin" />
                <span>Packaging...</span>
              </>
            ) : downloadStatus === "success" ? (
              <>
                <IconCircleCheck size={14} stroke={1.5} />
                <span>Downloaded</span>
              </>
            ) : (
              <>
                <IconDownload size={14} stroke={1.5} />
                <span>Download Bundle</span>
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="p-5 flex flex-col gap-4">
        <div className="bg-background border border-border rounded-control p-3.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[11px] font-mono uppercase tracking-wider text-subtle block mb-1">
              SHA-256 Tamper-Evident Ledger Digest
            </span>
            <p className="font-mono text-xs text-foreground break-all select-all">
              {report.verification_hash}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={handleCopyHash}>
            {copiedHash ? (
              <>
                <IconCircleCheck size={14} stroke={1.5} className="text-brand" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <IconCopy size={14} stroke={1.5} />
                <span>Copy</span>
              </>
            )}
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
          <div className="p-3 rounded-control bg-background border border-border">
            <div className="text-[11px] text-subtle">Audited Area</div>
            <div className="text-lg font-medium text-foreground tabular-nums mt-0.5">
              {rd.total_hectares.toFixed(2)} ha
            </div>
          </div>
          <div className="p-3 rounded-control bg-background border border-border">
            <div className="text-[11px] text-subtle">Gross Avoided</div>
            <div className="text-lg font-medium text-brand tabular-nums mt-0.5">
              {rd.gross_avoided_tco2e_est.toFixed(2)} tCO₂e (est.)
            </div>
          </div>
          <div className="p-3 rounded-control bg-background border border-border">
            <div className="text-[11px] text-subtle">Verified Plots</div>
            <div className="text-lg font-medium text-foreground tabular-nums mt-0.5">
              {rd.verified_plots_count}/{rd.enrolled_plots_count}
            </div>
          </div>
          <div className="p-3 rounded-control bg-background border border-border">
            <div className="text-[11px] text-subtle">Net Avoided</div>
            <div className="text-lg font-medium text-brand tabular-nums mt-0.5">
              {rd.net_avoided_tco2e_est.toFixed(2)} tCO₂e (est.)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
