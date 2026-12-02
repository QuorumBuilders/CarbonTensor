export type StatusTone = "success" | "warning" | "error" | "info";

export interface StatusTokenMeta {
  tone: StatusTone;
  label: string;
  badgeClass: string;
  dotClass: string;
}

const TONE_CLASSES: Record<StatusTone, { badgeClass: string; dotClass: string }> = {
  success: {
    badgeClass: "bg-status-success-bg text-status-success-fg border-status-success-fg/25",
    dotClass: "bg-status-success-fg",
  },
  warning: {
    badgeClass: "bg-status-warning-bg text-status-warning-fg border-status-warning-fg/25",
    dotClass: "bg-status-warning-fg",
  },
  error: {
    badgeClass: "bg-status-error-bg text-status-error-fg border-status-error-fg/25",
    dotClass: "bg-status-error-fg",
  },
  info: {
    badgeClass: "bg-status-info-bg text-status-info-fg border-status-info-fg/20",
    dotClass: "bg-status-info-fg",
  },
};

const STATUS_MAP: Record<string, { tone: StatusTone; label: string }> = {
  // Success
  ACTIVE: { tone: "success", label: "Active" },
  VALID: { tone: "success", label: "Valid Telemetry" },
  COMPLIANT: { tone: "success", label: "AWD Compliant" },
  DISBURSED: { tone: "success", label: "Disbursed" },
  SIMULATED_SUCCESS: { tone: "success", label: "Sandbox Settled" },
  COMPLETED: { tone: "success", label: "Settled" },
  APPROVED: { tone: "success", label: "Approved" },
  REGISTERED: { tone: "success", label: "Survey Verified" },
  VERIFIED: { tone: "success", label: "Identity Verified" },
  FINALIZED: { tone: "success", label: "Registry Certified" },
  AGREE: { tone: "success", label: "SAR Agree" },
  RESOLVED: { tone: "success", label: "Resolved" },

  // Warning
  PENDING: { tone: "warning", label: "Pending" },
  PENDING_VERIFICATION: { tone: "warning", label: "Pending Audit" },
  PENDING_SURVEY: { tone: "warning", label: "Survey Pending" },
  PENDING_VVB_AUDIT: { tone: "warning", label: "Awaiting VVB Audit" },
  UNVERIFIED: { tone: "warning", label: "Unverified" },
  SUSPICIOUS: { tone: "warning", label: "Suspicious" },
  SENSOR_FAULT: { tone: "warning", label: "Sensor Anomaly" },
  RADAR_DISCREPANCY: { tone: "warning", label: "Radar Discrepancy" },
  UNDER_REVIEW: { tone: "warning", label: "Under Review" },
  DISAGREE: { tone: "warning", label: "SAR Discrepancy" },
  WARNING: { tone: "warning", label: "Warning" },

  // Error
  REJECTED: { tone: "error", label: "Rejected" },
  NON_COMPLIANT: { tone: "error", label: "Flooding Violation" },
  FAILED: { tone: "error", label: "Failed" },
  SUSPENDED: { tone: "error", label: "Suspended" },
  FLAGGED: { tone: "error", label: "Flagged" },
  CRITICAL: { tone: "error", label: "Critical Fault" },

  // Info
  FALLOW: { tone: "info", label: "Fallow" },
  HARVESTED: { tone: "info", label: "Harvested" },
  SUBMITTED_TO_REGISTRY: { tone: "info", label: "Under Registry Review" },
  SANDBOX_NOTICE: { tone: "info", label: "Access Bank Sandbox (Simulated)" },
};

export function getStatusTokenMeta(status: string, customLabel?: string): StatusTokenMeta {
  const normalized = status.toUpperCase();
  const entry = STATUS_MAP[normalized] ?? { tone: "info" as const, label: status };
  const classes = TONE_CLASSES[entry.tone];

  return {
    tone: entry.tone,
    label: customLabel ?? entry.label,
    badgeClass: classes.badgeClass,
    dotClass: classes.dotClass,
  };
}
