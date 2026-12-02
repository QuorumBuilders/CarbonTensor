"use client";

import { useState } from "react";
import { IconMapPin, IconCheck, IconLoader2 } from "@tabler/icons-react";
import { MOCK_FARMERS } from "@/lib/mock-data";
import { api } from "@/lib/api/endpoints";
import type { Plot } from "@/types";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
} from "@/components/ui/field";

interface RegisterPlotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlotRegistered: (newPlot: Plot) => void;
}

export function RegisterPlotModal({
  isOpen,
  onClose,
  onPlotRegistered,
}: RegisterPlotModalProps) {
  const [farmerId, setFarmerId] = useState(MOCK_FARMERS[0].id);
  const [parcelName, setParcelName] = useState("Argungu Rice Basin Parcel D1");
  const [riceVariety, setRiceVariety] = useState("FARO 44 (Sippi)");
  const [calculatedArea, setCalculatedArea] = useState("1.85");
  const [sensorId, setSensorId] = useState("SENS-KB-006");
  const [plantingDate, setPlantingDate] = useState("2026-10-01");
  const [gpsBoundary, setGpsBoundary] = useState(
    JSON.stringify(
      [
        [4.546, 12.744],
        [4.55, 12.7442],
        [4.5498, 12.7405],
        [4.5458, 12.7402],
        [4.546, 12.744],
      ],
      null,
      2
    )
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const parsedArea = parseFloat(calculatedArea);
    if (Number.isNaN(parsedArea) || parsedArea <= 0) {
      setErrorMessage("Area must be a positive number in hectares.");
      return;
    }

    setIsSubmitting(true);
    try {
      let parsedCoords: [number, number][];
      try {
        parsedCoords = JSON.parse(gpsBoundary);
      } catch {
        parsedCoords = [
          [4.546, 12.744],
          [4.55, 12.7442],
          [4.5498, 12.7405],
          [4.5458, 12.7402],
          [4.546, 12.744],
        ];
      }

      const response = await api.plots.create({
        farm: parcelName,
        farmer: farmerId,
        rice_variety: riceVariety,
        calculated_area: parsedArea,
        boundary: {
          type: "Polygon",
          coordinates: [parsedCoords],
        },
      });

      setSuccessMessage(`Plot ${response.data.id} registered with Kebbi Union.`);
      setTimeout(() => {
        onPlotRegistered(response.data);
        setIsSubmitting(false);
        setSuccessMessage(null);
        onClose();
      }, 650);
    } catch {
      setErrorMessage("Could not register plot. Check inputs and retry.");
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open && !isSubmitting) onClose();
      }}
      title="Enroll Rice Plot to Cooperative"
      description="Register a smallholder parcel under Kebbi Green Rice Growers Union."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="reg-farmer">Smallholder Farmer</FieldLabel>
            <select
              id="reg-farmer"
              value={farmerId}
              onChange={(e) => setFarmerId(e.target.value)}
              className="h-9 w-full rounded-control border border-border bg-card px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {MOCK_FARMERS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.first_name} {f.last_name} ({f.phone_number})
                </option>
              ))}
            </select>
          </Field>

          <Field>
            <FieldLabel htmlFor="reg-parcel">Parcel Name / Cluster</FieldLabel>
            <Input
              id="reg-parcel"
              value={parcelName}
              onChange={(e) => setParcelName(e.target.value)}
              required
            />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field>
              <FieldLabel htmlFor="reg-variety">Rice Variety</FieldLabel>
              <Input
                id="reg-variety"
                value={riceVariety}
                onChange={(e) => setRiceVariety(e.target.value)}
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="reg-area">Area (Hectares)</FieldLabel>
              <Input
                id="reg-area"
                type="number"
                step="0.01"
                min="0.1"
                value={calculatedArea}
                onChange={(e) => setCalculatedArea(e.target.value)}
                className="font-mono tabular-nums"
                required
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field>
              <FieldLabel htmlFor="reg-sensor">Piezometer Sensor ID</FieldLabel>
              <Input
                id="reg-sensor"
                value={sensorId}
                onChange={(e) => setSensorId(e.target.value)}
                className="font-mono"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="reg-planting">Planting Date</FieldLabel>
              <Input
                id="reg-planting"
                type="date"
                value={plantingDate}
                onChange={(e) => setPlantingDate(e.target.value)}
                className="font-mono"
              />
            </Field>
          </div>

          <Field>
            <FieldLabel htmlFor="reg-geojson">GeoJSON Polygon Ring</FieldLabel>
            <textarea
              id="reg-geojson"
              rows={3}
              value={gpsBoundary}
              onChange={(e) => setGpsBoundary(e.target.value)}
              className="w-full rounded-control border border-border bg-background p-2.5 text-xs font-mono text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            />
            <FieldDescription>Closed WGS84 [lng, lat] linear ring.</FieldDescription>
          </Field>

          {errorMessage && <FieldError>{errorMessage}</FieldError>}

          {successMessage && (
            <div className="p-3 rounded-control bg-status-success-bg text-status-success-fg border border-status-success-fg/25 text-xs font-medium flex items-center gap-2">
              <IconCheck size={15} stroke={1.5} />
              <span>{successMessage}</span>
            </div>
          )}
        </FieldGroup>

        <div className="pt-3 border-t border-border flex items-center justify-end gap-2">
          <Button variant="outline" size="sm" disabled={isSubmitting} onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="accent" size="sm" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <IconLoader2 size={14} stroke={1.5} className="animate-spin" />
                <span>Registering...</span>
              </>
            ) : (
              <>
                <IconMapPin size={14} stroke={1.5} />
                <span>Confirm Enrollment</span>
              </>
            )}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
