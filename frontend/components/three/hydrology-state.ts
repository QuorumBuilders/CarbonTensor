export type HydrologyRegime =
  | "FLOODED"
  | "SAFE_AWD"
  | "REFLOOD_DUE"
  | "SENSOR_FAULT";

export interface HydrologyClassification {
  regime: HydrologyRegime;
  statusKey: string;
  label: string;
  methaneSuppressed: boolean;
  detail: string;
}

export function classifyHydrologyState(waterLevelCm: number): HydrologyClassification {
  if (waterLevelCm < -40) {
    return {
      regime: "SENSOR_FAULT",
      statusKey: "SENSOR_FAULT",
      label: "Sensor Fault",
      methaneSuppressed: false,
      detail: "Reading exceeds -40 cm physical Pani pipe depth.",
    };
  }
  if (waterLevelCm > 0) {
    return {
      regime: "FLOODED",
      statusKey: "NON_COMPLIANT",
      label: "Standing Flood",
      methaneSuppressed: false,
      detail: "Anaerobic soil horizon; methane formation active if sustained >21d.",
    };
  }
  if (waterLevelCm < -15) {
    return {
      regime: "REFLOOD_DUE",
      statusKey: "PENDING",
      label: "Re-Flood Due",
      methaneSuppressed: true,
      detail: "Below -15 cm AWD threshold; schedule shallow re-irrigation.",
    };
  }
  return {
    regime: "SAFE_AWD",
    statusKey: "COMPLIANT",
    label: "Safe AWD Aeration",
    methaneSuppressed: true,
    detail: "Root zone oxygenated; methanogenesis suppressed without yield loss.",
  };
}

export interface SceneTokenPalette {
  background: string;
  card: string;
  muted: string;
  border: string;
  foreground: string;
  brand: string;
  brandMuted: string;
  accent: string;
  successFg: string;
  warningFg: string;
  errorFg: string;
  infoFg: string;
}

const FALLBACK_PALETTE: SceneTokenPalette = {
  background: "#F8F7FA",
  card: "#FFFFFF",
  muted: "#F0EEF4",
  border: "#E2DFEA",
  foreground: "#161321",
  brand: "#0B4D25",
  brandMuted: "#EAF3ED",
  accent: "#F15A24",
  successFg: "#0B4D25",
  warningFg: "#7A4D05",
  errorFg: "#7A1C18",
  infoFg: "#0B4D25",
};

export function readCssThemeColors(): SceneTokenPalette {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return FALLBACK_PALETTE;
  }
  const styles = getComputedStyle(document.documentElement);
  const pick = (name: string, fallback: string) =>
    styles.getPropertyValue(name).trim() || fallback;

  return {
    background: pick("--background", FALLBACK_PALETTE.background),
    card: pick("--card", FALLBACK_PALETTE.card),
    muted: pick("--muted", FALLBACK_PALETTE.muted),
    border: pick("--border", FALLBACK_PALETTE.border),
    foreground: pick("--foreground", FALLBACK_PALETTE.foreground),
    brand: pick("--brand", FALLBACK_PALETTE.brand),
    brandMuted: pick("--brand-muted", FALLBACK_PALETTE.brandMuted),
    accent: pick("--accent", FALLBACK_PALETTE.accent),
    successFg: pick("--status-success-fg", FALLBACK_PALETTE.successFg),
    warningFg: pick("--status-warning-fg", FALLBACK_PALETTE.warningFg),
    errorFg: pick("--status-error-fg", FALLBACK_PALETTE.errorFg),
    infoFg: pick("--status-info-fg", FALLBACK_PALETTE.infoFg),
  };
}
