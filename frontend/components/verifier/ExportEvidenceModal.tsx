"use client";

import { useState } from "react";
import Link from "next/link";
import {
  IconDownload,
  IconCircleCheck,
  IconCopy,
  IconCoins,
  IconLock,
} from "@tabler/icons-react";
import {
  generateMRVReport,
  downloadMRVReportJSON,
} from "@/lib/evidence-generator";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ExportEvidenceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExportEvidenceModal({ isOpen, onClose }: ExportEvidenceModalProps) {
  const [copiedHash, setCopiedHash] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const sha256Digest = "e7b91d2c48f80459a997862f1c834928f5c35e98214227183e9b11ca0e58fa21";

  const handleCopyHash = () => {
    navigator.clipboard.writeText(sha256Digest);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  const handleDownload = (format: "json" | "csv") => {
    const report = generateMRVReport();
    if (format === "json") {
      downloadMRVReportJSON(report);
    } else {
      const csvRows = [
        "plot_id,sensor_serial,observation_count,anomaly_flags",
        ...report.evidence_references.map(
          (r) => `${r.plot_id},${r.sensor_serial},${r.observation_count},"${r.anomaly_flags.join(";")}"`
        ),
      ].join("\n");
      const blob = new Blob([csvRows], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "CarbonTensor-Evidence-Summary-Kebbi-2026.csv";
      a.click();
      URL.revokeObjectURL(url);
    }
    setDownloadSuccess(format.toUpperCase());
    setTimeout(() => setDownloadSuccess(null), 3000);
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title="MRV Verification Dossier (Audit Pack)"
      description="Tamper-evident multi-source audit package aligned with Verra VM0042 & UNFCCC AMS-III.H."
      className="max-w-2xl"
    >
      <div className="flex flex-col gap-4 text-xs">
        <div className="bg-background border border-border rounded-control p-3.5 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-medium text-foreground inline-flex items-center gap-1.5 font-mono">
              <IconLock size={14} stroke={1.5} className="text-brand" />
              <span>SHA-256 Tamper-Evident Ledger Digest</span>
            </span>
            <button
              type="button"
              onClick={handleCopyHash}
              className="text-[11px] text-brand hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              {copiedHash ? (
                <>
                  <IconCircleCheck size={13} stroke={1.5} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <IconCopy size={13} stroke={1.5} />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <p className="font-mono text-[11px] text-muted-foreground break-all select-all">
            {sha256Digest}
          </p>
        </div>

        {downloadSuccess && (
          <div className="p-3 rounded-control bg-status-success-bg text-status-success-fg border border-status-success-fg/25 flex items-center gap-2 font-medium">
            <IconCircleCheck size={15} stroke={1.5} />
            <span>{downloadSuccess} dossier downloaded cleanly.</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <Button variant="accent" size="md" onClick={() => handleDownload("json")}>
            <IconDownload size={15} stroke={1.5} />
            <span>Download JSON Dossier</span>
          </Button>
          <Button variant="outline" size="md" onClick={() => handleDownload("csv")}>
            <IconDownload size={15} stroke={1.5} />
            <span>Download CSV Summary</span>
          </Button>
        </div>

        <div className="pt-3 border-t border-border flex items-center justify-between">
          <Link
            href="/finance"
            onClick={onClose}
            className="text-xs font-medium text-brand inline-flex items-center gap-1.5 hover:underline"
          >
            <IconCoins size={14} stroke={1.5} />
            <span>Proceed to Finance Disbursement Portal</span>
          </Link>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
