# CarbonTensor Design System & Token Specification

**Status:** Canonical Foundation  
**Adjectives:** Verifiable • Grounded • Disciplined  
**Iconography:** `@tabler/icons-react` (`1.5px` stroke exclusively)  
**Typography:** `Google Sans` (`--font-google-sans`) & `Google Sans Code` (`--font-google-sans-code`) — Weights `400` Regular and `500` Medium strictly  

---

## 1. Remit 3-Row Color Architecture & Semantic Tokens

All components consume semantic CSS custom properties from `globals.css` / `@theme`. Raw hex values are prohibited in JSX and component stylesheets.

### Row 1 — Surfaces
* `--background` (`#F8F7FA`): Calm neutral canvas backing for main workspaces and landing bands.
* `--card` (`#FFFFFF`): Crisp elevation surface for workspace cards, enterprise tables, sidebar rail, modals, and drawers.
* `--muted` (`#F0EEF4`): Soft secondary surface for sticky table headers, inactive segmented tabs, and subtle hover tints.
* `--border` (`#E2DFEA`): Disciplined `1px` hairline divider separating layout panels without hover box-shadows.

### Row 2 — Ink & Brand
* `--foreground` (`#161321`): Primary high-contrast ink (`16.6:1` on `--card`, `15.4:1` on `--background`).
* `--muted-foreground` (`#484368`): Secondary body copy, table column headers, and descriptive subtitles (`7.8:1` on `--card`).
* `--subtle` (`#685E8A`): Tertiary metadata, timestamps, coordinate readouts, and captions (`4.9:1` on `--card`).
* `--brand` (`#0B4D25`): Forest Green 700 — primary brand ink, active `3px` navigation edge indicator, primary brand CTA (`--brand-hover` `#1B5C2D`, `--brand-muted` `#EAF3ED`, `--brand-foreground` `#FFFFFF`).
* **Conversion Action Accent:** `--accent` (`#F15A24`, hover `--accent-hover` `#CE4312`, tint `--accent-muted` `#FDF0EB`, `--accent-foreground` `#FFFFFF`) reserved strictly for primary conversion/settlement triggers.

### Row 3 — Status (`--status-*`)
One color pair per domain state, used exclusively where state is communicated:
* **Success (`ACTIVE`, `VALID`, `COMPLIANT`, `DISBURSED`, `SIMULATED_SUCCESS`, `COMPLETED`, `FINALIZED`, `AGREE`):**
  * `--status-success-bg`: `#EAF3ED` · `--status-success-fg`: `#0B4D25` (`7.1:1` AAA)
* **Warning (`PENDING`, `SUSPICIOUS`, `SENSOR_FAULT`, `RADAR_DISCREPANCY`, `UNDER_REVIEW`, `PENDING_VVB_AUDIT`, `DISAGREE`):**
  * `--status-warning-bg`: `#FDF5E6` · `--status-warning-fg`: `#7A4D05` (`6.4:1` AAA)
* **Error (`REJECTED`, `NON_COMPLIANT`, `FAILED`, `SUSPENDED`, `CRITICAL`):**
  * `--status-error-bg`: `#FDF0ED` · `--status-error-fg`: `#7A1C18` (`8.2:1` AAA)
* **Info (`FALLOW`, `HARVESTED`, `SUBMITTED_TO_REGISTRY`, `SANDBOX_NOTICE`):**
  * `--status-info-bg`: `#EEF4F8` · `--status-info-fg`: `#0B4D25` (`7.4:1` AAA)

---

## 2. Typography Hierarchy & Strict Weight Rule

* **Font Families:**
  * UI & Headings (`--font-sans`): `Google Sans`, `system-ui`, `-apple-system`, `sans-serif`
  * Telemetry & Code (`--font-mono`): `Google Sans Code`, `ui-monospace`, `monospace`
* **Permitted Weights:** `400` (Regular) and `500` (Medium) ONLY. Weights `600`–`900` are prohibited.
* **Tabular Numerals:** `.tabular-nums` (`font-variant-numeric: tabular-nums`) is mandatory on hectares, water depths (`cm`), dates, SHA-256 digests, and `NGN`/`USD` currency values.
* **Scale:**
  * Display / Hero: `36px`–`44px`, line-height `1.15`, weight `500`, tracking `-0.02em` (2 lines max)
  * H1 / Page Title: `28px`–`32px`, line-height `1.2`, weight `500`, tracking `-0.02em`
  * H2 / Section Title: `22px`–`24px`, line-height `1.25`, weight `500`, tracking `-0.015em`
  * H3 / Panel Title: `16px`–`18px`, line-height `1.3`, weight `500`
  * Body: `15px`–`16px`, line-height `1.5`, weight `400`
  * Control / Table Cell: `13px`–`14px`, line-height `1.4`, weight `400` or `500`
  * Caption / Table Header: `12px`, line-height `1.35`, weight `500`, uppercase tracking `0.05em`

---

## 3. Geometry, Elevation & Motion

* **Corner Radius:** `--radius-control: 6px`, `--radius-card: 8px`, `--radius-pill: 9999px` (strictly for status badges/chips).
* **Elevation:** Flat `1px` `var(--border)` dividers. **Zero hover box-shadows.** Interactive hover shifts border/background color cleanly; modals/drawers use clean single-layer separation.
* **Motion Tokens (exposed in `globals.css` `@theme`):**
  * `--duration-fast: 150ms` (button hover, icon slide `4px` right, focus ring, toggle)
  * `--duration-base: 200ms` (sidebar collapse, accordion expand, modal/drawer/dialog transition)
  * `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`
  * **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables transforms, telemetry flashes, and 3D continuous rotation.

---

## 4. Custom Navigation Shell (`PortalShell` + `AppSidebar`)

* **Desktop Sidebar:** Crisp `--card` (`#FFFFFF`) surface with `1px` `border-r border-border`, collapsible between `256px` expanded and `72px` icon rail with accessible tooltips.
* **Hierarchy & Chrome:**
  * Top **Cooperative Workspace Switcher** (`Kebbi Green Rice Growers Union` / cluster metadata).
  * Small uppercase group labels (`WORKSPACES`, `MRV AUDIT`, `SYSTEM`).
  * Single soft-tinted active row (`bg-brand-muted text-brand`) with a **`3px` left edge indicator** (`bg-brand`).
  * Pinned bottom utility cluster: **Settings**, **Support / Docs**, **Sandbox Status**, and **Persona Profile Switcher** (`Cooperative Admin`, `Field Verifier`, `Smallholder Farmer`).
* **Content Area:** Breadcrumbs, page title, role context, and view tabs sit inside `<main>` (no duplicate top SaaS navbar). Mobile (`< md`) uses a `56px` sticky header (`>=44px` touch targets) with slide-out drawer and compact bottom navigation bar.

---

## 5. Enterprise Data Table (`EnterpriseDataTable<TData>`)

* Powered by `@tanstack/react-table` with strict TypeScript & Zod-validated row schemas.
* **Capabilities:** Sticky `<thead>` (`bg-muted`), `ArrowUp`/`ArrowDown`/`Enter`/`Space` keyboard row navigation, multi-row checkbox selection + contextual bulk action toolbar, multi-column sorting (`Shift+Click` or click cycle), column visibility popover + left column pinning, `Compact` / `Comfortable` density toggle, search + faceted status/variety filters, client-side pagination, `--status-*` badges, `AlertDialog` confirmation for bulk/destructive/settlement actions, and explicit **Loading (Skeleton)**, **Empty (with next CTA)**, **Error (with Retry)**, and **Populated (with Live/Stale indicator)** states.

---

## 6. Interactive 3D AWD Paddy Hydrology & Piezometer Cutaway

* Built with `@react-three/fiber` + `@react-three/drei` + `three`, dynamically imported (`ssr: false`) with WebGL capability detection and a crisp semantic SVG cutaway fallback.
* **Visual Clarity:** Renders stratified paddy soil horizons (surface rice stubble, root-zone aeration layer `0 cm` to `-15 cm`, deep anaerobic clay `-15 cm` to `-40 cm`), a translucent perforated **Pani pipe** with graduated depth markings, an animated/scrubbable water table plane reacting in real time to the active plot's `water_level` (`+10 cm` to `-40 cm`), subtle suppressed CH₄ particle indicators when water drops below `-15 cm`, and a Sentinel-1 radar scan sweep indicator.
* **Performance & Accessibility:** Uses `frameloop="demand"` (invalidating only during active interpolation or pointer drag), pauses via `IntersectionObserver` when scrolled offscreen, honors `prefers-reduced-motion`, and derives all material colors from CarbonTensor CSS tokens.
