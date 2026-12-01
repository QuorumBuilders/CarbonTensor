"use client";

import { useState } from "react";
import Link from "next/link";
import {
  IconLeaf,
  IconArrowRight,
  IconCheck,
  IconAlertTriangle,
  IconAlertOctagon,
  IconInfoCircle,
  IconRefresh,
  IconPlus,
  IconTrash,
  IconSearch,
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconSatellite,
  IconBuildingCommunity,
  IconCoins,
  IconSettings,
  IconHelpCircle,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog } from "@/components/ui/dialog";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input } from "@/components/ui/field";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PaddyHydrology3D } from "@/components/three/PaddyHydrology3D";
import {
  EnterpriseDataTable,
  type EnterpriseColumnDef,
} from "@/components/table/EnterpriseDataTable";
import { cn } from "@/lib/utils";

interface SpecimenPlotRow {
  id: string;
  farmer: string;
  variety: string;
  depthCm: number;
  status: "COMPLIANT" | "NON_COMPLIANT" | "SENSOR_FAULT" | "RADAR_DISCREPANCY";
}

const SPECIMEN_ROWS: SpecimenPlotRow[] = [
  { id: "plot-001", farmer: "Aminu Bello", variety: "FARO 44", depthCm: -12.5, status: "COMPLIANT" },
  { id: "plot-002", farmer: "Fatima Usman", variety: "FARO 44", depthCm: -10.5, status: "COMPLIANT" },
  { id: "plot-003", farmer: "Sanusi Garba", variety: "FARO 44", depthCm: 4.8, status: "NON_COMPLIANT" },
  { id: "plot-004", farmer: "Balarabe Yusuf", variety: "FARO 52", depthCm: -82.0, status: "SENSOR_FAULT" },
  { id: "plot-005", farmer: "Zainab Aliyu", variety: "FARO 44", depthCm: -11.5, status: "RADAR_DISCREPANCY" },
];

const SPECIMEN_COLUMNS: EnterpriseColumnDef<SpecimenPlotRow>[] = [
  {
    id: "id",
    accessorKey: "id",
    header: "Plot Code",
    cell: ({ row }) => <span className="font-mono font-medium text-foreground">{row.original.id}</span>,
    enableHiding: false,
  },
  { id: "farmer", accessorKey: "farmer", header: "Smallholder" },
  { id: "variety", accessorKey: "variety", header: "Variety" },
  {
    id: "depthCm",
    accessorKey: "depthCm",
    header: "Water Depth",
    cell: ({ row }) => (
      <span className="font-mono tabular-nums font-medium text-foreground">
        {row.original.depthCm > 0 ? "+" : ""}
        {row.original.depthCm.toFixed(1)} cm
      </span>
    ),
  },
  {
    id: "status",
    accessorKey: "status",
    header: "AWD Status",
    cell: ({ row }) => <Badge status={row.original.status} withDot />,
  },
];

export default function DesignSystemPage() {
  const [activeTab, setActiveTab] = useState("cooperative");
  const [isSwitchOn, setIsSwitchOn] = useState(true);
  const [isRailCollapsed, setIsRailCollapsed] = useState(false);
  const [activeNavId, setActiveNavId] = useState("dashboard");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [depthCm, setDepthCm] = useState(-14.5);
  const [tableNotice, setTableNotice] = useState<string | null>(null);
  const [textInputValue, setTextInputValue] = useState("FARO 44 (Sippi)");
  const [textErrorValue, setTextErrorValue] = useState("SENS-FAULT-INVALID");

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased pb-24">
      {/* Top Reference Header */}
      <header className="border-b border-border bg-card sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-control bg-brand flex items-center justify-center text-brand-foreground">
              <IconLeaf size={18} stroke={1.5} />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-base tracking-tight text-foreground">
                CarbonTensor
              </span>
              <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-pill bg-brand-muted text-brand border border-brand/20">
                Design System v2.1
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-xs font-medium text-muted-foreground hover:text-foreground transition-brand"
            >
              Landing
            </Link>
            <Link
              href="/dashboard"
              className="text-xs font-medium text-muted-foreground hover:text-foreground transition-brand"
            >
              Coop Dashboard
            </Link>
            <div className="h-4 w-px bg-border hidden sm:block" />
            <span className="hidden sm:inline text-xs font-mono text-subtle">
              Google Sans 400/500 • Tabler 1.5px
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 flex flex-col gap-14">
        {/* Opening Statement */}
        <section className="flex flex-col gap-2 pb-8 border-b border-border">
          <h1 className="text-3xl font-medium tracking-tight text-foreground">
            CarbonTensor Design System
          </h1>
          <p className="text-base font-normal text-muted-foreground max-w-3xl leading-relaxed">
            The tokens and components CarbonTensor is built from — all visual changes happen here first.
          </p>
        </section>

        {/* 1. Remit 3-Row Color System */}
        <section id="colors" className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-medium tracking-tight text-foreground">
              Remit Three-Row Color Palette
            </h2>
            <p className="text-sm text-muted-foreground">
              Three semantic rows govern all surfaces, ink hierarchy, brand focus, and status states. Zero raw hexes in product components.
            </p>
          </div>

          {/* Row 1: Surfaces */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground">
              Row 1 — Surfaces
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { token: "--background", hex: "#F8F7FA", role: "Canvas backing", preview: "bg-background" },
                { token: "--card", hex: "#FFFFFF", role: "Workspace & sidebar surface", preview: "bg-card" },
                { token: "--muted", hex: "#F0EEF4", role: "Table headers & tabs", preview: "bg-muted" },
                { token: "--border", hex: "#E2DFEA", role: "1px hairline dividers", preview: "bg-border" },
              ].map((item) => (
                <div key={item.token} className="rounded-card border border-border bg-card p-3 flex flex-col gap-2">
                  <div className={cn("h-11 w-full rounded-control border border-border", item.preview)} />
                  <div className="text-xs font-mono font-medium text-foreground">{item.token}</div>
                  <div className="text-[11px] font-mono text-subtle">{item.hex} • {item.role}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Ink & Brand */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground">
              Row 2 — Ink &amp; Brand
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { token: "--foreground", hex: "#161321", role: "Primary ink (16.6:1)", preview: "bg-foreground text-card" },
                { token: "--muted-foreground", hex: "#484368", role: "Body & headers (7.8:1)", preview: "bg-muted-foreground text-card" },
                { token: "--subtle", hex: "#685E8A", role: "Metadata (4.9:1)", preview: "bg-subtle text-card" },
                { token: "--brand", hex: "#0B4D25", role: "Primary brand & active edge", preview: "bg-brand text-brand-foreground" },
                { token: "--accent", hex: "#F15A24", role: "Conversion CTA trigger", preview: "bg-accent text-accent-foreground" },
              ].map((item) => (
                <div key={item.token} className="rounded-card border border-border bg-card p-3 flex flex-col gap-2">
                  <div className={cn("h-11 w-full rounded-control border border-border flex items-center justify-center text-[11px] font-mono", item.preview)}>
                    {item.hex}
                  </div>
                  <div className="text-xs font-mono font-medium text-foreground">{item.token}</div>
                  <div className="text-[11px] font-mono text-subtle">{item.role}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 3: Status */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground">
              Row 3 — Status (--status-*)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-card border border-border bg-card p-4 flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                  <span>Success</span>
                  <span>7.1:1 AAA</span>
                </div>
                <Badge status="COMPLIANT" withDot />
                <p className="text-[11px] text-muted-foreground">Verified AWD dry-downs, settled sandbox payouts, active unions.</p>
              </div>
              <div className="rounded-card border border-border bg-card p-4 flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                  <span>Warning</span>
                  <span>6.4:1 AAA</span>
                </div>
                <Badge status="SENSOR_FAULT" withDot />
                <p className="text-[11px] text-muted-foreground">Piezometer bounds warnings, pending audits, SAR moisture discrepancies.</p>
              </div>
              <div className="rounded-card border border-border bg-card p-4 flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                  <span>Error</span>
                  <span>8.2:1 AAA</span>
                </div>
                <Badge status="NON_COMPLIANT" withDot />
                <p className="text-[11px] text-muted-foreground">Continuous flooding &gt;21d, failed transfers, rejected observations.</p>
              </div>
              <div className="rounded-card border border-border bg-card p-4 flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                  <span>Info</span>
                  <span>7.4:1 AAA</span>
                </div>
                <Badge status="SUBMITTED_TO_REGISTRY" withDot />
                <p className="text-[11px] text-muted-foreground">Fallow/harvested states, registry reviews, sandbox environment notices.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Typography & Geometry */}
        <section id="typography" className="flex flex-col gap-6 pt-8 border-t border-border">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-medium tracking-tight text-foreground">
              Google Sans Scale &amp; Tabular Figures
            </h2>
            <p className="text-sm text-muted-foreground">
              Strictly Google Sans + Google Sans Code in weights 400 (Regular) and 500 (Medium) only.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-card border border-border bg-card p-6 flex flex-col gap-4">
              <div>
                <div className="text-[11px] font-mono text-subtle">Display • 36px • 500</div>
                <div className="text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
                  Measure paddy water levels.
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-subtle">H1 • 28px • 500</div>
                <div className="text-2xl font-medium tracking-tight text-foreground">
                  Kebbi Green Rice Growers Union
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-subtle">Body • 15px • 400</div>
                <p className="text-sm sm:text-base font-normal text-muted-foreground leading-relaxed">
                  Perforated Pani pipes track drawdown to -15.0 cm so methane formation halts without reducing smallholder rice yields.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-card border border-border bg-card p-6 flex flex-col justify-between gap-3 font-mono text-xs">
              <div className="pb-2 border-b border-border flex items-center justify-between text-muted-foreground">
                <span>Google Sans Code • tabular-nums</span>
                <span className="text-brand">400 / 500</span>
              </div>
              <div className="p-2.5 rounded-control bg-background border border-border flex items-center justify-between">
                <span className="text-muted-foreground">Aeration Depth:</span>
                <span className="tabular-nums font-medium text-brand">-15.4 cm</span>
              </div>
              <div className="p-2.5 rounded-control bg-background border border-border flex items-center justify-between">
                <span className="text-muted-foreground">Avoided Methane:</span>
                <span className="tabular-nums font-medium text-foreground">18,400.00 tCO₂e (est.)</span>
              </div>
              <div className="p-2.5 rounded-control bg-background border border-border flex items-center justify-between">
                <span className="text-muted-foreground">Farmer Pool (70%):</span>
                <span className="tabular-nums font-medium text-foreground">₦58,912,000.00</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Buttons, Motion & Form Controls */}
        <section id="controls" className="flex flex-col gap-6 pt-8 border-t border-border">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-medium tracking-tight text-foreground">
              Controls, Focus Rings &amp; Motion Tokens
            </h2>
            <p className="text-sm text-muted-foreground">
              150ms / 200ms cubic-bezier(0.16, 1, 0.3, 1), icon slide micro-interaction, zero hover shadows.
            </p>
          </div>

          <div className="rounded-card border border-border bg-card p-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">
                <span>Open Dashboard</span>
                <IconArrowRight size={15} stroke={1.5} className="transition-transform duration-fast group-hover:translate-x-1" />
              </Button>
              <Button variant="accent" onClick={() => setIsModalOpen(true)}>
                <IconPlus size={15} stroke={1.5} />
                <span>Enroll New Plot</span>
              </Button>
              <Button variant="outline">
                <IconRefresh size={15} stroke={1.5} />
                <span>Refresh Telemetry</span>
              </Button>
              <Button variant="danger">
                <IconTrash size={15} stroke={1.5} />
                <span>Deactivate Plot</span>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t border-border">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="ds-variety">Rice Variety</FieldLabel>
                  <Input
                    id="ds-variety"
                    value={textInputValue}
                    onChange={(e) => setTextInputValue(e.target.value)}
                  />
                  <FieldDescription>Certified Kebbi AWD cultivar.</FieldDescription>
                </Field>
              </FieldGroup>

              <Field invalid>
                <FieldLabel htmlFor="ds-sensor-err">Sensor Serial (Invalid)</FieldLabel>
                <Input
                  id="ds-sensor-err"
                  aria-invalid="true"
                  value={textErrorValue}
                  onChange={(e) => setTextErrorValue(e.target.value)}
                />
                <FieldError>Expected SENS-KB-### format.</FieldError>
              </Field>

              <div className="flex flex-col gap-3">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid grid-cols-3 w-full">
                    <TabsTrigger value="cooperative">Coop</TabsTrigger>
                    <TabsTrigger value="verifier">Verifier</TabsTrigger>
                    <TabsTrigger value="finance">Finance</TabsTrigger>
                  </TabsList>
                </Tabs>
                <div className="flex items-center justify-between p-2.5 rounded-control border border-border bg-background">
                  <span className="text-xs font-medium text-foreground">Sentinel-1 Sync</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={isSwitchOn}
                    onClick={() => setIsSwitchOn(!isSwitchOn)}
                    className={cn(
                      "w-11 h-6 rounded-pill p-0.5 transition-colors duration-fast cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                      isSwitchOn ? "bg-brand" : "bg-border"
                    )}
                  >
                    <span
                      className={cn(
                        "block size-5 rounded-pill bg-card transition-transform duration-fast",
                        isSwitchOn ? "translate-x-5" : "translate-x-0"
                      )}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Custom Light Navigation Rail + Interactive 3D Hydrology Specimen */}
        <section id="shell-and-3d" className="flex flex-col gap-6 pt-8 border-t border-border">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-medium tracking-tight text-foreground">
              Custom Light Sidebar Rail &amp; Interactive 3D Cutaway
            </h2>
            <p className="text-sm text-muted-foreground">
              Crisp --card sidebar with 3px --brand active edge marker, paired with the demand-driven 3D AWD Paddy Hydrology Cutaway.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Light Sidebar Rail Specimen */}
            <div
              className={cn(
                "rounded-card border border-border bg-card p-3 flex flex-col justify-between transition-all duration-base ease-brand",
                isRailCollapsed ? "lg:col-span-2" : "lg:col-span-4"
              )}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-b border-border">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="size-7 rounded-control bg-brand text-brand-foreground flex items-center justify-center shrink-0">
                      <IconLeaf size={15} stroke={1.5} />
                    </div>
                    {!isRailCollapsed && (
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-foreground truncate">Kebbi Green Union</div>
                        <div className="text-[10px] font-mono text-subtle truncate">KGG-COOP-049</div>
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsRailCollapsed(!isRailCollapsed)}
                    aria-label={isRailCollapsed ? "Expand rail" : "Collapse rail"}
                    className="p-1.5 rounded-control text-muted-foreground hover:bg-muted hover:text-foreground transition-brand cursor-pointer"
                  >
                    {isRailCollapsed ? (
                      <IconLayoutSidebarLeftExpand size={15} stroke={1.5} />
                    ) : (
                      <IconLayoutSidebarLeftCollapse size={15} stroke={1.5} />
                    )}
                  </button>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    {!isRailCollapsed && (
                      <span className="px-2.5 text-[10px] font-mono uppercase tracking-wider text-subtle">
                        Workspaces
                      </span>
                    )}
                    {[
                      { id: "dashboard", label: "Cooperative Hub", icon: IconBuildingCommunity },
                      { id: "verifier", label: "MRV Verifier", icon: IconSatellite },
                      { id: "finance", label: "Finance & Payouts", icon: IconCoins },
                    ].map((item) => {
                      const Icon = item.icon;
                      const isActive = activeNavId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveNavId(item.id)}
                          title={isRailCollapsed ? item.label : undefined}
                          className={cn(
                            "relative flex items-center gap-2.5 px-3 py-2 rounded-control text-xs font-medium transition-brand cursor-pointer",
                            isActive
                              ? "bg-brand-muted text-brand"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground",
                            isRailCollapsed && "justify-center px-0"
                          )}
                        >
                          {isActive && (
                            <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-pill bg-brand" />
                          )}
                          <Icon size={16} stroke={1.5} className="shrink-0" />
                          {!isRailCollapsed && <span className="truncate">{item.label}</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <IconSettings size={14} stroke={1.5} />
                  {!isRailCollapsed && <span>Settings</span>}
                </span>
                {!isRailCollapsed && (
                  <span className="inline-flex items-center gap-1.5">
                    <IconHelpCircle size={14} stroke={1.5} />
                    <span>Support</span>
                  </span>
                )}
              </div>
            </div>

            {/* Interactive 3D AWD Paddy Hydrology Specimen */}
            <div className={isRailCollapsed ? "lg:col-span-10" : "lg:col-span-8"}>
              <PaddyHydrology3D
                waterLevelCm={depthCm}
                plotId="plot-001"
                radarState={depthCm > 0 ? "WET" : "DRY"}
                interactive
                onDepthChange={setDepthCm}
              />
            </div>
          </div>
        </section>

        {/* 5. Enterprise Data Table & 4 Designed States */}
        <section id="enterprise-table" className="flex flex-col gap-6 pt-8 border-t border-border">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-medium tracking-tight text-foreground">
              Enterprise Data Table &amp; Four Designed States
            </h2>
            <p className="text-sm text-muted-foreground">
              Sticky headers, keyboard row navigation, multi-column sorting, pinning, density toggle, bulk confirmation, and explicit loading/empty/error/populated states.
            </p>
          </div>

          {tableNotice && (
            <div className="px-4 py-2.5 rounded-control border border-brand/30 bg-brand-muted text-brand text-xs font-mono">
              {tableNotice}
            </div>
          )}

          <EnterpriseDataTable
            title="Kebbi Enrolled Plots (Specimen)"
            subtitle="Use ↑/↓ keys to focus rows, Space to select, and try Density or Columns controls."
            data={SPECIMEN_ROWS}
            columns={SPECIMEN_COLUMNS}
            getRowId={(r) => r.id}
            enableSelection
            initialPinnedLeft={["id"]}
            initialPageSize={5}
            liveIndicator="LIVE"
            liveLabel="4x Daily Telemetry"
            searchPlaceholder="Filter plot or farmer..."
            facetedFilter={{
              columnId: "status",
              label: "Compliance",
              options: [
                { value: "COMPLIANT", label: "AWD Compliant" },
                { value: "NON_COMPLIANT", label: "Flooding" },
                { value: "SENSOR_FAULT", label: "Fault" },
              ],
            }}
            bulkActions={[
              {
                id: "inspect",
                label: "Flag Selected for Audit",
                variant: "danger",
                confirmTitle: "Confirm Audit Flagging",
                confirmDescription: (rows) =>
                  `Flag ${rows.length} selected plot(s) for VVB field inspection?`,
                confirmButtonLabel: "Confirm Flag",
                onConfirm: (rows) => {
                  setTableNotice(`Flagged ${rows.map((r) => r.id).join(", ")} for inspection.`);
                },
              },
            ]}
          />

          {/* Side-by-Side 4 States */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-card border border-border bg-card p-5 flex flex-col gap-3">
              <div className="text-xs font-mono font-medium text-foreground pb-2 border-b border-border">
                1 • Loading State
              </div>
              <div className="flex flex-col gap-2.5 animate-pulse">
                <div className="h-4 bg-muted rounded-control w-3/4" />
                <div className="h-3 bg-muted rounded-control w-full" />
                <div className="h-12 bg-muted rounded-control w-full" />
              </div>
            </div>

            <div className="rounded-card border border-border bg-card p-5 flex flex-col justify-between gap-3">
              <div className="text-xs font-mono font-medium text-foreground pb-2 border-b border-border">
                2 • Empty State
              </div>
              <div className="text-center flex flex-col items-center gap-1.5">
                <IconSearch size={18} stroke={1.5} className="text-muted-foreground" />
                <div className="text-xs font-medium text-foreground">No plots match filter</div>
                <p className="text-[11px] text-muted-foreground">Reset filters to view union plots.</p>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                Reset Plot Filters
              </Button>
            </div>

            <div className="rounded-card border border-border bg-card p-5 flex flex-col justify-between gap-3">
              <div className="text-xs font-mono font-medium text-foreground pb-2 border-b border-border">
                3 • Error State
              </div>
              <div className="text-center flex flex-col items-center gap-1.5">
                <IconAlertOctagon size={18} stroke={1.5} className="text-status-error-fg" />
                <div className="text-xs font-medium text-foreground">Telemetry Stream Failed</div>
                <p className="text-[11px] text-muted-foreground">Endpoint /observations/ timed out.</p>
              </div>
              <Button variant="danger" size="sm" className="w-full">
                <IconRefresh size={14} stroke={1.5} />
                <span>Retry Connection</span>
              </Button>
            </div>

            <div className="rounded-card border border-border bg-card p-5 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <span className="text-xs font-mono font-medium text-foreground">4 • Populated</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-brand">
                  <span className="size-1.5 rounded-pill bg-brand animate-pulse" />
                  LIVE
                </span>
              </div>
              <div className="flex flex-col gap-1 font-mono">
                <div className="text-xs text-muted-foreground">plot-001 • SENS-KB-001</div>
                <div className="text-xl font-medium text-brand tabular-nums">-12.5 cm</div>
                <div className="text-[11px] text-subtle">Safe AWD Aeration Active</div>
              </div>
              <div className="text-[10px] font-mono text-subtle pt-2 border-t border-border flex items-center justify-between">
                <span>Synced 12m ago</span>
                <IconCheck size={13} stroke={1.5} className="text-brand" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Dialog
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        title="Enroll New Paddy Plot"
        description="Register a smallholder parcel under Kebbi Green Rice Growers Union."
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="ds-modal-parcel">Parcel Name</FieldLabel>
            <Input id="ds-modal-parcel" defaultValue="Argungu Basin Parcel D6" />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field>
              <FieldLabel htmlFor="ds-modal-area">Area (ha)</FieldLabel>
              <Input id="ds-modal-area" type="number" step="0.01" defaultValue="1.85" className="font-mono tabular-nums" />
            </Field>
            <Field>
              <FieldLabel htmlFor="ds-modal-variety">Rice Variety</FieldLabel>
              <Input id="ds-modal-variety" defaultValue="FARO 44" />
            </Field>
          </div>
          <div className="pt-3 border-t border-border flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="accent" size="sm" onClick={() => setIsModalOpen(false)}>
              Confirm Enrollment
            </Button>
          </div>
        </FieldGroup>
      </Dialog>
    </div>
  );
}
