import { describe, expect, it } from "vitest";
import {
  PlotSchema,
  ObservationSchema,
  PaymentSchema,
  validatePlotList,
} from "@/lib/schemas";
import { getStatusTokenMeta } from "@/lib/status-tokens";

describe("Domain Zod Schemas", () => {
  it("validates a conforming Plot record", () => {
    const result = PlotSchema.safeParse({
      id: "plot-001",
      farm: "Argungu Rice Basin Parcel D1",
      cooperative: "coop-kebbi-01",
      farmer: "farmer-001",
      boundary: {
        type: "Polygon",
        coordinates: [
          [
            [4.53, 12.74],
            [4.532, 12.74],
            [4.532, 12.742],
            [4.53, 12.742],
            [4.53, 12.74],
          ],
        ],
      },
      calculated_area: 1.75,
      rice_variety: "FARO 44 (Sippi)",
      registration_status: "REGISTERED",
      activity_status: "ACTIVE",
      created_at: "2025-05-01T00:00:00Z",
    });
    expect(result.success).toBe(true);
  });

  it("rejects negative calculated_area and non-closed GeoJSON polygon", () => {
    const result = PlotSchema.safeParse({
      id: "plot-bad",
      farm: "Invalid Parcel",
      boundary: {
        type: "Polygon",
        coordinates: [[[4.53, 12.74], [4.532, 12.74]]],
      },
      calculated_area: -2,
      rice_variety: "FARO 44",
      registration_status: "REGISTERED",
      activity_status: "ACTIVE",
      created_at: "2025-05-01T00:00:00Z",
    });
    expect(result.success).toBe(false);
  });

  it("validates Observation bounds and rejects NaN water_level", () => {
    expect(
      ObservationSchema.safeParse({
        id: "obs-1",
        source_type: "IOT_PIEZOMETER",
        plot: "plot-001",
        cultivation_cycle: "cycle-001",
        observed_at: "2026-10-20T06:00:00Z",
        water_level: -15.2,
        validation_status: "VALID",
      }).success
    ).toBe(true);

    expect(
      ObservationSchema.safeParse({
        id: "obs-2",
        source_type: "IOT_PIEZOMETER",
        plot: "plot-001",
        cultivation_cycle: "cycle-001",
        observed_at: "2026-10-20T06:00:00Z",
        water_level: Number.NaN,
        validation_status: "VALID",
      }).success
    ).toBe(false);
  });

  it("validates Payment amounts are strictly positive", () => {
    expect(
      PaymentSchema.safeParse({
        id: "pay-001",
        beneficiary_type: "farmer",
        beneficiary_id: "farmer-001",
        beneficiary_name: "Aminu Bello",
        bank_name: "Access Bank Plc",
        account_number: "0192847120",
        amount: 2740000,
        currency: "NGN",
        payment_provider: "Access Bank Sandbox",
        provider_reference: "ACB-SBX-2026-001",
        status: "SIMULATED_SUCCESS",
        initiated_at: "2026-11-01T10:00:00Z",
      }).success
    ).toBe(true);

    expect(
      PaymentSchema.safeParse({
        id: "pay-bad",
        beneficiary_type: "farmer",
        beneficiary_id: "farmer-001",
        beneficiary_name: "Aminu Bello",
        bank_name: "Access Bank Plc",
        account_number: "0192847120",
        amount: 0,
        currency: "NGN",
        payment_provider: "Access Bank Sandbox",
        provider_reference: "ACB-SBX-2026-002",
        status: "PENDING",
        initiated_at: "2026-11-01T10:00:00Z",
      }).success
    ).toBe(false);
  });

  it("filters malformed entries gracefully in validatePlotList", () => {
    const validPlot = {
      id: "plot-001",
      farm: "Argungu D1",
      boundary: {
        type: "Polygon" as const,
        coordinates: [
          [
            [4.53, 12.74],
            [4.532, 12.74],
            [4.532, 12.742],
            [4.53, 12.74],
          ],
        ],
      },
      calculated_area: 1.5,
      rice_variety: "FARO 44",
      registration_status: "REGISTERED" as const,
      activity_status: "ACTIVE" as const,
      created_at: "2025-05-01T00:00:00Z",
    };
    const parsed = validatePlotList([validPlot, { id: "broken" }]);
    expect(parsed).toHaveLength(1);
    expect(parsed[0]?.id).toBe("plot-001");
  });
});

describe("Status Token Mapper", () => {
  it("maps every domain status deterministically to --status-* semantic classes", () => {
    expect(getStatusTokenMeta("COMPLIANT").tone).toBe("success");
    expect(getStatusTokenMeta("DISBURSED").tone).toBe("success");
    expect(getStatusTokenMeta("SENSOR_FAULT").tone).toBe("warning");
    expect(getStatusTokenMeta("RADAR_DISCREPANCY").tone).toBe("warning");
    expect(getStatusTokenMeta("PENDING").tone).toBe("warning");
    expect(getStatusTokenMeta("NON_COMPLIANT").tone).toBe("error");
    expect(getStatusTokenMeta("FAILED").tone).toBe("error");
    expect(getStatusTokenMeta("FALLOW").tone).toBe("info");
    expect(getStatusTokenMeta("SUBMITTED_TO_REGISTRY").tone).toBe("info");
  });
});
