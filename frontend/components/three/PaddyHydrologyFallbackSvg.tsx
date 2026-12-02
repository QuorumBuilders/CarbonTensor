import type { HydrologyClassification } from "./hydrology-state";

interface PaddyHydrologyFallbackSvgProps {
  waterLevelCm: number;
  classification: HydrologyClassification;
  radarState?: "WET" | "DRY";
}

export function PaddyHydrologyFallbackSvg({
  waterLevelCm,
  classification,
  radarState,
}: PaddyHydrologyFallbackSvgProps) {
  // Map +10 cm .. -40 cm into SVG Y coordinates (44px .. 196px)
  const clamped = Math.max(-40, Math.min(10, waterLevelCm));
  const surfaceY = 74; // 0 cm soil datum
  const thresholdY = 120; // -15 cm AWD target
  const waterY = surfaceY - (clamped / 10) * 30;
  const clampedWaterY = Math.min(waterY, 196);
  const waterHeight = Math.max(0, 196 - clampedWaterY);
  const pipeWaterY = Math.max(38, waterY);
  const pipeWaterHeight = Math.max(0, 194 - pipeWaterY);
  const waterColor =
    classification.regime === "FLOODED" ? "var(--accent)" : "var(--brand)";

  return (
    <div
      data-testid="paddy-hydrology-fallback"
      className="relative w-full h-full min-h-[220px] rounded-control border border-border bg-background overflow-hidden flex items-center justify-center p-3"
    >
      <svg
        viewBox="0 0 360 210"
        className="w-full h-full max-h-[220px]"
        role="img"
        aria-label={`Paddy soil and Pani pipe cutaway showing water depth ${waterLevelCm.toFixed(1)} cm`}
      >
        {/* Sky / Above-ground zone */}
        <rect x="0" y="0" width="360" height={surfaceY} fill="var(--background)" />

        {/* Root-zone soil horizon (0 cm to -15 cm) */}
        <rect
          x="20"
          y={surfaceY}
          width="320"
          height={thresholdY - surfaceY}
          fill="var(--brand-muted)"
          stroke="var(--border)"
        />

        {/* Deep clay horizon (-15 cm to -40 cm) */}
        <rect
          x="20"
          y={thresholdY}
          width="320"
          height="76"
          fill="var(--muted)"
          stroke="var(--border)"
        />

        {/* Water column fill */}
        <rect
          x="20"
          y={clampedWaterY}
          width="320"
          height={waterHeight}
          fill={waterColor}
          fillOpacity="0.16"
          className="transition-all duration-base ease-brand"
        />

        {/* Waterline */}
        <line
          x1="20"
          y1={waterY}
          x2="340"
          y2={waterY}
          stroke={waterColor}
          strokeWidth="2"
          className="transition-all duration-base ease-brand"
        />

        {/* Soil datum (0 cm) */}
        <line
          x1="20"
          y1={surfaceY}
          x2="340"
          y2={surfaceY}
          stroke="var(--foreground)"
          strokeOpacity="0.35"
          strokeDasharray="4 3"
        />
        <text
          x="28"
          y={surfaceY - 6}
          fontSize="9"
          fill="var(--muted-foreground)"
          fontFamily="var(--font-mono)"
        >
          0.0 cm Soil Surface
        </text>

        {/* -15 cm Safe AWD Threshold */}
        <line
          x1="20"
          y1={thresholdY}
          x2="340"
          y2={thresholdY}
          stroke="var(--brand)"
          strokeWidth="1.25"
          strokeDasharray="3 3"
        />
        <text
          x="28"
          y={thresholdY - 5}
          fontSize="9"
          fill="var(--brand)"
          fontFamily="var(--font-mono)"
        >
          -15.0 cm AWD Threshold
        </text>

        {/* Perforated Pani Pipe */}
        <rect
          x="164"
          y="36"
          width="32"
          height="160"
          rx="4"
          fill="var(--card)"
          stroke="var(--foreground)"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <rect
          x="166"
          y={pipeWaterY}
          width="28"
          height={pipeWaterHeight}
          fill={waterColor}
          fillOpacity="0.35"
          className="transition-all duration-base ease-brand"
        />
        {[90, 108, 126, 144, 162, 180].map((cy) => (
          <g key={cy}>
            <circle cx="173" cy={cy} r="1.5" fill="var(--muted-foreground)" />
            <circle cx="187" cy={cy} r="1.5" fill="var(--muted-foreground)" />
          </g>
        ))}

        {/* Sensor cap */}
        <rect
          x="160"
          y="26"
          width="40"
          height="12"
          rx="3"
          fill="var(--brand)"
        />
        <text
          x="208"
          y="35"
          fontSize="9"
          fill="var(--muted-foreground)"
          fontFamily="var(--font-mono)"
        >
          Piezometer Tube
        </text>

        {radarState && (
          <text
            x="332"
            y="24"
            textAnchor="end"
            fontSize="9"
            fill="var(--subtle)"
            fontFamily="var(--font-mono)"
          >
            SAR: {radarState}
          </text>
        )}
      </svg>
    </div>
  );
}
