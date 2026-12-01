# Product Requirements Document (PRD): CarbonTensor Unslop Refactor

**Status:** Approved for Implementation (v2.1 — Google Sans, Custom Light Shell, 3D Hydrology & Enterprise Table)  
**Modes:** Both (Site Mode + App Mode)  
**Target Platform:** Next.js 16+ App Router, TypeScript, Tailwind CSS v4, `@tabler/icons-react`, `@tanstack/react-table`, `@react-three/fiber`, `Google Sans` & `Google Sans Code`  
**Target Deployment:** Standalone zero-backend demo with resilient DRF mock fallback  

---

## 1. Executive Summary & Problem Space

**CarbonTensor** is an institutional digital Measurement, Reporting, and Verification (MRV) and climate finance platform that aggregates Nigerian smallholder rice farming cooperatives to measure Alternate Wetting and Drying (AWD) water management, verify avoided methane emissions, and automate carbon dividend distributions.

### Target Audience & Personas
1. **Cooperative Administrators (`account_type: "cooperative"`)**: Union managers (e.g. Kebbi Green Rice Growers Union) who aggregate hundreds of 1–2 hectare smallholder paddies into registered cohorts, monitor daily water schedules, verify live water table depth against AWD rules, and review collective dividend pools.
2. **Independent Verifiers / Auditors (`account_type: "staff"`)**: Accredited Validation and Verification Bodies (VVBs like AfricaRice or Bureau Veritas) conducting rigorous MRV audits against UNFCCC AMS-III.H and Verra VM0042 standards by reconciling in-situ piezometers against Sentinel-1 SAR satellite radar observations.
3. **Smallholder Farmers (`account_type: "farmer"`)**: Smallholders in the Argungu Rima River Basin who follow drainage schedules, receive feature-phone SMS/USSD alerts (`*384#`), and receive 70% direct dividend pass-through into local bank accounts in Nigerian Naira (NGN).

---

## 2. Modes & Scope

The application encompasses two integrated modes:
* **Site Mode**: Public brand landing page (`/`) and authentication entry points (`/auth/login`, `/auth/register`) designed to explain AWD agronomy, show verifiable data architecture, and eliminate marketing slop.
* **App Mode**: Authenticated multi-role operating environment (`/dashboard`, `/verifier`, `/finance`) featuring cartographic GIS maps, interactive 3D paddy hydrology cutaways, high-density enterprise data tables, anomaly audit dossiers, and Access Bank sandbox payment execution.

---

## 3. Must-Haves (Core Requirements)

### 3.1 Site Mode (`/`, `/auth/login`, `/auth/register`)
* **7-Section Dailo / Signal Sales Rhythm (`/`):**
  1. **Restrained Sticky Navbar:** Transparent over hero grid, transitions smoothly to crisp `--card` + `1px` `--border` on scroll (`Sign In` + `Open Portal`).
  2. **Centered Hero + Interactive 3D Cutaway Preview:** 2-line `Google Sans` (`font-medium`) headline, 3-line subtitle, 2 actions, and a peeking product surface embedding the live **3D AWD Paddy Hydrology & Piezometer Cutaway** (toggleable between `+5.0 cm Flooded` and `-15.0 cm Aerated`).
  3. **Aggregation Economics & AWD Contrast:** Clean side-by-side comparison with plain hairline dividers (no card-in-card clutter).
  4. **Asymmetric Bento Solution Grid:** 4 distinct surfaces with inline UI/SVG schematics (6h Piezometer Telemetry, Sentinel-1 SAR Cross-Check, Cooperative Roster Aggregation, 70/15/15 Escrow).
  5. **70/15/15 Dividend Split + USSD (`*384#`) Preview:** Single horizontal stacked bar paired with feature-phone SMS/USSD confirmation schematic.
  6. **Calm Divider-Based FAQ:** Narrow `max-w-3xl` column, plain hairline dividers, first item open.
  7. **Centered Closing CTA + 4-Column Footer:** Reuses the hero grid backdrop cleanly.
* **Architectural Authentication Screens (`/auth/login`, `/auth/register`):**
  * Replace the photo-carousel split with a calm MRV cohort context & 1-click demo persona rail alongside a flat, label-above `Google Sans` form (`FieldGroup`/`Field`, inline validation, smooth `150ms` focus/submit states, zero hover shadows).

### 3.2 App Mode (`/dashboard`, `/verifier`, `/finance`)
* **Custom Light Navigation Shell (`PortalShell` + `AppSidebar`):**
  * Crisp `--card` (`#FFFFFF`) collapsible desktop sidebar (`256px` expanded / `72px` icon rail with tooltips), uppercase group labels (`WORKSPACES`, `MRV AUDIT`, `SYSTEM`), soft-tinted active row (`--brand-muted` `#EAF3ED`) with a **`3px` `--brand` left edge indicator**, cooperative workspace switcher, and pinned Settings / Support / Persona controls.
  * Page context, breadcrumbs, and view tabs live inside `<main>`. Mobile (`< md`) provides a `56px` header, accessible drawer, and compact bottom tab bar (`>=44px` touch targets).
* **Primary-Surface Workspace Layouts (No 4-Metric-Card Template):**
  * **Cooperative Hub (`/dashboard`):** Leads with the **GIS Map + Interactive 3D AWD Paddy Hydrology Cutaway** & **Enterprise `PlotsTable`** (with compact inline cluster summary strip and 30-day water-level chart + `SensorSimulatorBar`).
  * **Verifier Audit Portal (`/verifier`):** Leads with **Enterprise `AnomalyQueueTable`** (bulk review/resolve with `AlertDialog` confirmation) paired with Sentinel-1 SAR cross-check and cryptographic JSON/CSV dossier export.
  * **Disbursement Portal (`/finance`):** Leads with **Enterprise `PaymentsLedgerTable`** (bulk settlement confirmation) paired with the 70/15/15 split visualizer and Access Bank Sandbox trigger.
* **Enterprise Data Table (`EnterpriseDataTable<TData>`):**
  * Powered by `@tanstack/react-table` + Zod domain schemas: sticky header, `ArrowUp`/`ArrowDown`/`Enter`/`Space` keyboard navigation, multi-row selection + bulk actions with `AlertDialog` confirmation, multi-column sorting, column visibility + pinning, `Compact`/`Comfortable` density toggle, search + faceted filters, pagination, and all 4 states (`loading`, `empty`, `error` + retry, `populated` + live/stale badge).
* **Interactive 3D AWD Paddy Hydrology & Piezometer Cutaway:**
  * Lightweight R3F cutaway showing soil horizons, root zone, perforated Pani pipe, live water level (`-40 cm` to `+10 cm`), CH₄ suppression indicators below `-15 cm`, and Sentinel-1 pass state—running `frameloop="demand"`, pausing offscreen / under `prefers-reduced-motion`, and degrading to an SVG cutaway when WebGL is unavailable.

---

## 4. Non-Goals (Out of Scope)

* **Multi-Project Backend Management**: Scope strictly limited to one project (Kebbi State rice cluster). No `projects/` application.
* **Direct Blockchain or Token Speculation**: Carbon avoidance is strictly recorded as `tCO₂e (est.)`. No tokens or NFTs.
* **Live Commercial Fiat Movement**: All financial transactions remain strictly within the simulated `Access Bank Sandbox (Simulated)` environment.

---

## 5. Functional & Non-Functional Requirements

### 5.1 Accessibility & Usability (WCAG 2.1 AA)
* **Contrast Ratios**: Minimum `4.5:1` for body copy and `3.0:1` for large headings and active UI controls.
* **Keyboard Focus Rings**: Strict `focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2` on all interactive controls.
* **Reduced Motion**: Full support for `prefers-reduced-motion: reduce`, disabling transforms, flashes, and 3D continuous rotation.
* **Touch Targets**: Minimum `44 × 44 px` hit targets on mobile viewports.

### 5.2 Data Integrity & Typographic Standards
* **Tabular Figures**: Enforce `tabular-nums` on all hectares (`ha`), carbon volumes (`tCO₂e (est.)`), water levels (`cm`), and currency figures (`NGN`/`USD`).
* **Scientific & Financial Honesty Qualification**:
  * All carbon figures must be explicitly labeled as `tCO₂e (est.)`.
  * All banking integrations must be explicitly labeled as `Access Bank Sandbox (Simulated)`.
  * All satellite radar observations must be qualified as `Sentinel-1 Radar Cross-Check (Sample)`.
* **Zero AI Cliché Copy**: Complete ban on marketing fluff: *"revolutionize"*, *"unlock"*, *"seamless"*, *"lightning fast"*, *"game-changing"*. Headlines `<= 2` lines; subtitles `<= 3` lines.

---

## 6. Visual Foundation & Remit Token Summary

* **Reference Adjectives:** `Verifiable • Grounded • Disciplined`
* **Row 1 — Surfaces:** `--background: #F8F7FA`, `--card: #FFFFFF`, `--muted: #F0EEF4`, `--border: #E2DFEA`
* **Row 2 — Ink & Brand:** `--foreground: #161321`, `--muted-foreground: #484368`, `--subtle: #685E8A`, `--brand: #0B4D25` (plus conversion `--accent: #F15A24`)
* **Row 3 — Status:** `--status-success-*` (`#EAF3ED`/`#0B4D25`), `--status-warning-*` (`#FDF5E6`/`#7A4D05`), `--status-error-*` (`#FDF0ED`/`#7A1C18`), `--status-info-*` (`#EEF4F8`/`#0B4D25`)
* **Typography:** `Google Sans` (`400`, `500`) + `Google Sans Code` (`400`, `500`) ONLY. Zero `600`–`900` weights.
* **Corner Geometry & Iconography:** `6px` controls (`rounded-control`), `8px` cards (`rounded-card`), `9999px` status pills (`rounded-pill`), `@tabler/icons-react` (`1.5px` stroke).
