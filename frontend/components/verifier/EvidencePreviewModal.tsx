"use client";

import { useState } from "react";
import { IconCopy, IconCircleCheck, IconDownload, IconFileCode } from "@tabler/icons-react";
import {
  generateMRVReport,
  downloadMRVReportJSON,
} from "@/lib/evidence-generator";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface EvidencePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload?: () => void;
}

export function EvidencePreviewModal({
  isOpen,
  onClose,
  onDownload,
}: EvidencePreviewModalProps) {
  const [copiedJson, setCopiedJson] = useState(false);

  const report = generateMRVReport();
  const jsonPayload = JSON.stringify(report, null, 2);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonPayload);
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  const handleDownload = () => {
    downloadMRVReportJSON(report);
    onDownload?.();
    onClose();
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title="MRV Evidence Package — JSON Payload Preview"
      description={`${report.version} • SHA-256: ${report.verification_hash.slice(0, 24)}…`}
      className="max-w-3xl"
    >
      <div className="flex flex-col gap-4">
        <div className="rounded-control border border-border bg-foreground text-card overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 border-b border-border/20 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 text-brand-muted">
              <IconFileCode size={14} stroke={1.5} />
              CarbonTensor-Evidence-Package-Kebbi-2026.json
            </span>
            <span className="text-[11px] text-subtle tabular-nums">
              {(new Blob([jsonPayload]).size / 1024).toFixed(1)} KB
            </span>
          </div>
          <pre className="p-4 max-h-80 overflow-auto text-[11px] font-mono leading-relaxed text-brand-muted">
            {jsonPayload}
          </pre>
        </div>

        <div className="flex items-center justify-end gap-2">
          <Button variant="outline" size="sm" onClick={handleCopyJson}>
            {copiedJson ? (
              <>
                <IconCircleCheck size={14} stroke={1.5} className="text-brand" />
                <span>Copied JSON</span>
              </>
            ) : (
              <>
                <IconCopy size={14} stroke={1.5} />
                <span>Copy JSON</span>
              </>
            )}
          </Button>
          <Button variant="accent" size="sm" onClick={handleDownload}>
            <IconDownload size={14} stroke={1.5} />
            <span>Download JSON Bundle</span>
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
