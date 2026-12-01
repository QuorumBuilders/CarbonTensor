import { z } from "zod";

export const GeoJsonPolygonSchema = z.object({
  type: z.literal("Polygon"),
  coordinates: z
    .array(
      z
        .array(z.tuple([z.number().finite(), z.number().finite()]))
        .min(4, "Polygon linear ring requires at least 4 coordinates")
    )
    .min(1),
});

export const PlotSchema = z.object({
  id: z.string().min(1),
  farm: z.string().min(1),
  cooperative: z.string().optional(),
  farmer: z.string().optional(),
  boundary: GeoJsonPolygonSchema,
  calculated_area: z.number().finite().positive(),
  rice_variety: z.string().min(1),
  registration_status: z.enum(["REGISTERED", "PENDING_SURVEY", "REJECTED"]),
  activity_status: z.enum(["ACTIVE", "FALLOW", "HARVESTED"]),
  created_at: z.string().min(1),
});

export const ObservationSchema = z.object({
  id: z.string().min(1),
  source_type: z.enum(["IOT_PIEZOMETER", "MANUAL_PANI_PIPE", "HYBRID"]),
  sensor: z.string().optional(),
  plot: z.string().min(1),
  cultivation_cycle: z.string().min(1),
  observed_at: z.string().min(1),
  water_level: z.number().finite().min(-150).max(50),
  validation_status: z.enum(["VALID", "SUSPICIOUS", "REJECTED"]),
  rejection_reason: z.string().optional(),
});

export const SatelliteObservationSchema = z.object({
  id: z.string().min(1),
  plot: z.string().min(1),
  provider: z.enum(["Sentinel-1 SAR", "Landsat-8", "PlanetScope"]),
  observed_at: z.string().min(1),
  observation_data: z.object({
    status: z.enum(["AGREE", "DISAGREE"]),
    confidence: z.number().finite().min(0).max(100),
    radar_state: z.enum(["WET", "DRY"]),
    sensor_state: z.enum(["WET", "DRY"]),
  }),
});

export const PaymentSchema = z.object({
  id: z.string().min(1),
  beneficiary_type: z.enum(["farmer", "cooperative"]),
  beneficiary_id: z.string().min(1),
  beneficiary_name: z.string().min(1),
  bank_name: z.string().min(1),
  account_number: z.string().min(4),
  amount: z.number().finite().positive(),
  currency: z.string().min(1),
  payment_provider: z.string().min(1),
  provider_reference: z.string().min(1),
  status: z.enum(["PENDING", "COMPLETED", "FAILED", "SIMULATED_SUCCESS"]),
  initiated_at: z.string().min(1),
  completed_at: z.string().optional(),
  bonus: z.string().optional(),
  recipient_farmer: z.string().optional(),
  transaction_reference: z.string().optional(),
  amount_ngn: z.number().finite().positive().optional(),
  disbursed_at: z.string().optional(),
  simulation_environment: z.literal("Access Bank Sandbox (Simulated)").optional(),
});

export const AnomalySeveritySchema = z.enum(["CRITICAL", "WARNING"]);
export const AnomalyStatusSchema = z.enum(["ACTIVE", "UNDER_REVIEW", "RESOLVED"]);

export const AnomalyItemSchema = z.object({
  id: z.string().min(1),
  plotId: z.string().min(1),
  farmerName: z.string().min(1),
  farmerPhone: z.string().min(1),
  riceVariety: z.string().min(1),
  flagReason: z.string().min(1),
  severity: AnomalySeveritySchema,
  telemetrySource: z.string().min(1),
  detectedAt: z.string().min(1),
  waterLevel: z.number().finite(),
  status: AnomalyStatusSchema,
  recommendedAction: z.string().min(1),
});

export type ValidatedPlot = z.infer<typeof PlotSchema>;
export type ValidatedObservation = z.infer<typeof ObservationSchema>;
export type ValidatedPayment = z.infer<typeof PaymentSchema>;
export type ValidatedAnomalyItem = z.infer<typeof AnomalyItemSchema>;

function parseValidItems<T>(schema: z.ZodType<T>, items: unknown[]): T[] {
  const valid: T[] = [];
  for (const item of items) {
    const parsed = schema.safeParse(item);
    if (parsed.success) {
      valid.push(parsed.data);
    }
  }
  return valid;
}

export function validatePlotList(items: unknown[]): ValidatedPlot[] {
  return parseValidItems(PlotSchema, items);
}

export function validateObservationList(items: unknown[]): ValidatedObservation[] {
  return parseValidItems(ObservationSchema, items);
}

export function validatePaymentList(items: unknown[]): ValidatedPayment[] {
  return parseValidItems(PaymentSchema, items);
}
