"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { PortalShell } from "@/components/shared/PortalShell";
import { PortalBreadcrumbHeader } from "@/components/shared/PortalBreadcrumbHeader";
import { PlotMapWrapper } from "@/components/dashboard/PlotMapWrapper";
import { PlotsTable } from "@/components/dashboard/PlotsTable";
import { PlotSpotlightCard } from "@/components/dashboard/PlotSpotlightCard";
import { RegisterPlotModal } from "@/components/dashboard/RegisterPlotModal";
import { WaterLevelChart } from "@/components/dashboard/WaterLevelChart";
import { SensorSimulatorBar } from "@/components/dashboard/SensorSimulatorBar";
import { PaddyHydrology3D } from "@/components/three/PaddyHydrology3D";
import { UssdMockModal } from "@/components/farmer/UssdMockModal";
import { Button } from "@/components/ui/button";
import { enrichPlots, type PlotEnriched } from "@/lib/plot-utils";
import { MOCK_PLOTS, MOCK_OBSERVATIONS } from "@/lib/mock-data";
import { api, subscribeToObservations } from "@/lib/api/endpoints";
import type { Plot, Observation } from "@/types";
import { IconPlus, IconDeviceMobile, IconCheck } from "@tabler/icons-react";

export default function DashboardPage() {
  const [plots, setPlots] = useState<Plot[]>(MOCK_PLOTS);
  const [selectedPlotId, setSelectedPlotId] = useState<string>("plot-001");
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isUssdModalOpen, setIsUssdModalOpen] = useState(false);
  const [observations, setObservations] = useState<Observation[]>(MOCK_OBSERVATIONS);
  const [flashingPlotId, setFlashingPlotId] = useState<string | null>(null);
  const [waterLevelOverrides, setWaterLevelOverrides] = useState<Record<string, number>>({});
  const [tableError, setTableError] = useState<string | null>(null);
  const [isLoadingPlots, setIsLoadingPlots] = useState(false);
  const [actionBanner, setActionBanner] = useState<string | null>(null);

  const loadPlots = useCallback(async () => {
    setIsLoadingPlots(true);
    setTableError(null);
    try {
      const response = await api.plots.list();
      if (response.data && response.data.length > 0) {
        setPlots(response.data);
      }
    } catch {
      setTableError("Unable to retrieve plots from API. Retry or continue with local dataset.");
    } finally {
      setIsLoadingPlots(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    api.plots
      .list()
      .then((response) => {
        if (active && response.data && response.data.length > 0) {
          setPlots(response.data);
        }
      })
      .catch(() => {
        // Fallback already handled in api client
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const checkUssdParam = () => {
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        if (params.get("modal") === "ussd" || params.get("view") === "farmer") {
          setIsUssdModalOpen(true);
        }
      }
    };
    queueMicrotask(checkUssdParam);
    window.addEventListener("popstate", checkUssdParam);
    const handleOpenUssd = () => setIsUssdModalOpen(true);
    window.addEventListener("carbontensor:open-ussd", handleOpenUssd);

    return () => {
      window.removeEventListener("popstate", checkUssdParam);
      window.removeEventListener("carbontensor:open-ussd", handleOpenUssd);
    };
  }, []);

  const handleObservationCreated = useCallback((newObs: Observation) => {
    setObservations((prev) => [...prev, newObs]);
    setWaterLevelOverrides((prev) => ({
      ...prev,
      [newObs.plot]: newObs.water_level,
    }));
    setFlashingPlotId(newObs.plot);
    setTimeout(() => setFlashingPlotId(null), 650);
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToObservations((newObs) => {
      handleObservationCreated(newObs);
    });

    const handleSelectPlotEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ plotId: string }>;
      if (customEvent.detail?.plotId) {
        setSelectedPlotId(customEvent.detail.plotId);
      }
    };
    window.addEventListener("carbontensor:select-plot", handleSelectPlotEvent);

    return () => {
      unsubscribe();
      window.removeEventListener("carbontensor:select-plot", handleSelectPlotEvent);
    };
  }, [handleObservationCreated]);

  const enrichedPlots = enrichPlots(plots);
  const baseSelectedPlot: PlotEnriched =
    enrichedPlots.find((p) => p.id === selectedPlotId) || enrichedPlots[0];

  const selectedPlot: PlotEnriched = useMemo(() => {
    const overridden = waterLevelOverrides[selectedPlotId];
    if (overridden === undefined) return baseSelectedPlot;

    let waterStatusText = baseSelectedPlot.waterStatusText;
    if (overridden < -40) {
      waterStatusText = `Sensor Fault Anomaly (${overridden.toFixed(1)} cm)`;
    } else if (overridden > 0) {
      waterStatusText = `Submerged / Flooded (+${overridden.toFixed(1)} cm)`;
    } else {
      waterStatusText = `Safe AWD Drying (${overridden.toFixed(1)} cm)`;
    }

    return {
      ...baseSelectedPlot,
      currentWaterLevel: overridden,
      waterStatusText,
    };
  }, [baseSelectedPlot, selectedPlotId, waterLevelOverrides]);

  const handlePlotRegistered = (newPlot: Plot) => {
    setPlots((prev) => [newPlot, ...prev]);
    setSelectedPlotId(newPlot.id);
    setActionBanner(`Plot ${newPlot.id} successfully registered with Kebbi Union.`);
  };

  return (
    <PortalShell
      cooperativeName="Kebbi Green Rice Growers Union"
      roleBadge="Cooperative Admin"
    >
      <div className="flex flex-col gap-6">
        <PortalBreadcrumbHeader
          breadcrumb="Cooperative Hub"
          title="Kebbi Green Rice Growers Cooperative Union"
          description="Monitor GIS parcel boundaries, inspect live Pani pipe hydrology in 3D, and manage AWD cultivation telemetry across the Argungu Rima River Basin."
          meta="KGG-COOP-2024-NG-049 • 2026 Wet Season"
          tabs={[
            { label: "Spatial & Plots", href: "/dashboard", active: true },
            { label: "MRV Verifier Audit", href: "/verifier" },
            { label: "Finance & Payouts", href: "/finance" },
          ]}
          actions={
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsUssdModalOpen(true)}
              >
                <IconDeviceMobile size={15} stroke={1.5} />
                <span>Farmer SMS (*384#)</span>
              </Button>
              <Button
                variant="accent"
                size="sm"
                onClick={() => setIsRegisterModalOpen(true)}
              >
                <IconPlus size={15} stroke={1.5} />
                <span>Enroll New Plot</span>
              </Button>
            </>
          }
        />

        {/* Compact Inline Cluster Summary Strip (Replaces generic 4-card template) */}
        <div className="rounded-card border border-border bg-card px-4 py-3 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono tabular-nums">
            <div>
              <span className="text-subtle mr-1.5">Enrolled Area:</span>
              <span className="font-medium text-foreground">3,420 ha</span>
            </div>
            <div>
              <span className="text-subtle mr-1.5">Active Telemetry:</span>
              <span className="font-medium text-brand">{plots.length} pilot / 380 union plots</span>
            </div>
            <div>
              <span className="text-subtle mr-1.5">Avoided Methane:</span>
              <span className="font-medium text-foreground">18,400 tCO₂e (est.)</span>
            </div>
            <div>
              <span className="text-subtle mr-1.5">Farmer Pool (70%):</span>
              <span className="font-medium text-foreground">₦84.16M (est.)</span>
            </div>
          </div>
          <span className="text-[11px] font-mono text-subtle">
            Access Bank Sandbox (Simulated)
          </span>
        </div>

        {actionBanner && (
          <div className="px-4 py-2.5 rounded-control border border-status-success-fg/25 bg-status-success-bg text-status-success-fg text-xs font-medium flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2">
              <IconCheck size={15} stroke={1.5} />
              <span>{actionBanner}</span>
            </span>
            <button
              type="button"
              onClick={() => setActionBanner(null)}
              className="text-[11px] font-mono underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Primary Surface 1: GIS Map + 3D Hydrology Cutaway + Plot Spotlight */}
        <section
          id="map"
          aria-label="Cartographic Plot Boundaries and 3D Hydrology"
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          <div className="lg:col-span-7">
            <PlotMapWrapper
              plots={plots}
              selectedPlotId={selectedPlotId}
              onSelectPlot={setSelectedPlotId}
            />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <PaddyHydrology3D
              waterLevelCm={selectedPlot.currentWaterLevel}
              plotId={selectedPlot.id}
              radarState={selectedPlot.currentWaterLevel > 0 ? "WET" : "DRY"}
              interactive
              onDepthChange={(depth) =>
                setWaterLevelOverrides((prev) => ({
                  ...prev,
                  [selectedPlot.id]: depth,
                }))
              }
            />
            <PlotSpotlightCard plot={selectedPlot} />
          </div>
        </section>

        {/* Live Telemetry Simulator + 30-Day Time Series */}
        <section id="telemetry" className="flex flex-col gap-4">
          <SensorSimulatorBar
            activePlotId={selectedPlotId}
            onObservationCreated={handleObservationCreated}
          />
          <div id="water-chart">
            <WaterLevelChart
              selectedPlotId={selectedPlotId}
              onSelectPlot={setSelectedPlotId}
              observations={observations}
            />
          </div>
        </section>

        {/* Primary Surface 2: Enterprise Plots Roster */}
        <section aria-label="Enrolled Plots Roster">
          <PlotsTable
            plots={plots}
            selectedPlotId={selectedPlotId}
            onSelectPlot={setSelectedPlotId}
            onOpenRegisterModal={() => setIsRegisterModalOpen(true)}
            flashingPlotId={flashingPlotId}
            waterLevelOverrides={waterLevelOverrides}
            isLoading={isLoadingPlots}
            error={tableError}
            onRetry={loadPlots}
            onBulkFlagPlots={(flagged) =>
              setActionBanner(
                `Flagged ${flagged.map((p) => p.id).join(", ")} for field verification inspection.`
              )
            }
          />
        </section>
      </div>

      <RegisterPlotModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        onPlotRegistered={handlePlotRegistered}
      />

      <UssdMockModal
        isOpen={isUssdModalOpen}
        onClose={() => setIsUssdModalOpen(false)}
      />
    </PortalShell>
  );
}
