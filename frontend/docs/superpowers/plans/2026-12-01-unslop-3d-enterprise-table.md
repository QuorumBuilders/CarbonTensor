# Unslop Frontend, 3D Visuals, Transitions & Enterprise Table Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Align CarbonTensor's entire frontend (`/` landing, `/auth/*`, `/design-system`, `PortalShell`/`AppSidebar`, `/dashboard`, `/verifier`, `/finance`) on `Google Sans` + `Google Sans Code` (400/500), Remit 3-row tokens, a crisp light custom sidebar shell, a reusable typed `EnterpriseDataTable<TData>`, and an interactive demand-driven 3D AWD Paddy Hydrology Cutaway—verified by Vitest, `tsc`, `eslint`, and `next build`.

**Architecture:** Build in disciplined stages inside `.worktrees/feat-frontend-unslop-3d-enterprise-table`: first lock domain schemas (`zod`), tokens (`globals.css`, `layout.tsx`), shadcn primitives, and `/design-system` for user sign-off; then build the shared `EnterpriseDataTable<TData>`, `PaddyHydrology3D` (R3F + WebGL/SVG fallback), and light `PortalShell`/`AppSidebar`; finally refactor App Mode portals (`/dashboard`, `/verifier`, `/finance`) and Site Mode (`/`, `/auth/login`, `/auth/register`) one screen at a time with TDD and atomic commits.

**Tech Stack:** Next.js `16.4.5` (App Router), React `19.3.0`, TypeScript strict, Tailwind CSS v4, `@tabler/icons-react`, `@tanstack/react-table`, `three` + `@react-three/fiber` + `@react-three/drei`, `zod`, `vitest` + `@testing-library/react` + `jsdom`.

**Spec:** `frontend/design/prd.md`, `frontend/design/design.md`, `frontend/design/app-map.md`, `GLOSSARY.md`

## Global Constraints

- Directory boundary: touch only `frontend/` code/docs (plus root `GLOSSARY.md`, `docs/adr/`, `.gitignore` explicitly approved for domain-modeling & git-worktrees). Never touch `backend/`.
- Package manager: `pnpm` exclusively inside `frontend/`.
- Typography: `Google_Sans` (`--font-sans`) + `Google_Sans_Code` (`--font-mono`) strictly in weights `400` (Regular) and `500` (Medium) only. No `font-semibold`/`font-bold`/`font-extrabold`.
- Icons: `@tabler/icons-react` (`stroke={1.5}`) exclusively; remove all `lucide-react` imports from refactored files.
- Colors: Remit 3-row semantic tokens (`--background`, `--card`, `--muted`, `--border`; `--foreground`, `--muted-foreground`, `--subtle`, `--brand`; `--status-*`) + conversion `--accent`. Zero raw hexes in JSX/CSS components (3D scene reads computed CSS tokens at mount).
- Radii & Elevation: `rounded-control` (`6px`), `rounded-card` (`8px`), `rounded-pill` (`9999px` badges only). Zero `rounded-2xl`/`rounded-3xl`, zero hover box-shadows, zero decorative blur/glassmorphism.
- Honesty Copy Invariants: `tCO₂e (est.)`, `Access Bank Sandbox (Simulated)`, `Sentinel-1 Radar Cross-Check (Sample)`. Zero banned marketing buzzwords.
- Accessibility & Motion: `focus-visible:ring-2 focus-visible:ring-brand`, `>=44px` mobile touch targets, `prefers-reduced-motion: reduce` support, `frameloop="demand"` + `IntersectionObserver` pause + SVG fallback on 3D canvas.

## Review Focus

1. **WebGL missing / headless test environment**: `PaddyHydrology3D` must detect WebGL context support safely and fall back cleanly to `PaddyHydrologyFallbackSvg` without uncaught Canvas/Three.js errors.
2. **Keyboard navigation & row selection in `EnterpriseDataTable`**: `ArrowUp`/`ArrowDown` must move active row focus within filtered/paginated rows, `Space` must toggle selection without scrolling, and `Enter` must trigger row inspection even when bulk checkboxes exist.
3. **Destructive / settlement confirmation guard**: Clicking bulk *"Resolve Selected"*, *"Flag Selected"*, or *"Batch Disburse"* must never mutate state until the user explicitly confirms inside `AlertDialog`.
4. **4-State completeness (`loading`, `empty`, `error`, `populated`)**: All three portal tables must preserve search/filter controls cleanly and recover from simulated or real network errors via the `Retry` action.
5. **Next.js 16 `cacheComponents` & SSR safety**: Dynamic `ssr: false` wrappers for `PaddyHydrology3D` and Leaflet `PlotMap` must build cleanly with `pnpm build` without hydration mismatches or missing client directives.

---

### Task 1: Foundation Tokens, Google Sans, Zod Domain Schemas & Shadcn Primitives

**Files:**
- Modify: `frontend/app/layout.tsx`, `frontend/app/globals.css`, `frontend/tailwind.config.ts`, `frontend/package.json`
- Create: `frontend/vitest.config.ts`, `frontend/vitest.setup.ts`, `frontend/components.json`, `frontend/lib/schemas.ts`, `frontend/lib/status-tokens.ts`
- Create UI primitives: `frontend/components/ui/button.tsx`, `frontend/components/ui/badge.tsx`, `frontend/components/ui/table.tsx`, `frontend/components/ui/skeleton.tsx`, `frontend/components/ui/alert-dialog.tsx`, `frontend/components/ui/dialog.tsx`, `frontend/components/ui/dropdown-menu.tsx`, `frontend/components/ui/tabs.tsx`, `frontend/components/ui/tooltip.tsx`, `frontend/components/ui/field.tsx`
- Test: `frontend/lib/__tests__/schemas.test.ts`

- [ ] **Step 1: Write failing unit tests for Zod domain schemas & status token mapper** (`PlotSchema`, `ObservationSchema`, `PaymentSchema`, `getStatusBadgeMeta` covering all enums and invalid boundary values like out-of-range coordinates or negative area).
- [ ] **Step 2: Run `pnpm test` to verify failing test** (Vitest reports missing `lib/schemas.ts`).
- [ ] **Step 3: Implement `lib/schemas.ts`, `lib/status-tokens.ts`, update `layout.tsx` (`Google_Sans` + `Google_Sans_Code` 400/500), `globals.css` (`--duration-fast`, `--duration-base`, `--ease-out`, focus ring, reduced-motion), `tailwind.config.ts`, and `components/ui/*` primitives.**
- [ ] **Step 4: Run `pnpm test` & `pnpm tsc --noEmit` to verify pass.**
- [ ] **Step 5: Atomic commit (`feat(design): wire Google Sans, Remit motion tokens, Zod schemas, and ui primitives`).**

---

### Task 2: Interactive 3D AWD Paddy Hydrology Cutaway (`PaddyHydrology3D`)

**Files:**
- Create: `frontend/components/three/useWebGLSupport.ts`
- Create: `frontend/components/three/PaddyHydrologyFallbackSvg.tsx`
- Create: `frontend/components/three/PaddyHydrologyScene.tsx`
- Create: `frontend/components/three/PaddyHydrology3D.tsx` (dynamic `ssr: false` wrapper + `IntersectionObserver` + `prefers-reduced-motion` + live depth scrubber / telemetry readout)
- Test: `frontend/components/three/__tests__/PaddyHydrology3D.test.tsx`

- [ ] **Step 1: Write failing tests for WebGL fallback rendering, water-level state classification (`+5 cm` Flooded vs `-15 cm` Safe AWD vs `< -40 cm` Sensor Fault), and `prefers-reduced-motion` static indicator.**
- [ ] **Step 2: Run `pnpm test` to verify failing test.**
- [ ] **Step 3: Implement `useWebGLSupport`, `PaddyHydrologyFallbackSvg`, `PaddyHydrologyScene` (soil horizons, perforated Pani pipe, token-derived water plane shader/material, CH₄ suppression particles, Sentinel-1 sweep line, `frameloop="demand"`), and `PaddyHydrology3D` wrapper.**
- [ ] **Step 4: Run `pnpm test` & `pnpm tsc --noEmit` to verify pass.**
- [ ] **Step 5: Atomic commit (`feat(3d): add demand-driven 3D AWD paddy hydrology cutaway with SVG fallback`).**

---

### Task 3: Reusable Typed `EnterpriseDataTable<TData>`

**Files:**
- Create: `frontend/components/table/EnterpriseDataTable.tsx`
- Create: `frontend/components/table/TableToolbar.tsx`
- Create: `frontend/components/table/TablePagination.tsx`
- Create: `frontend/components/table/BulkActionConfirmDialog.tsx`
- Test: `frontend/components/table/__tests__/EnterpriseDataTable.test.tsx`

- [ ] **Step 1: Write failing tests covering: (a) loading skeleton, empty + reset CTA, error + retry button, populated + live badge; (b) search + faceted filter + multi-column sort; (c) density toggle & column visibility; (d) keyboard navigation (`ArrowDown`/`Enter`/`Space`); (e) bulk selection + `AlertDialog` confirmation gating action execution.**
- [ ] **Step 2: Run `pnpm test` to verify failing test.**
- [ ] **Step 3: Implement `EnterpriseDataTable<TData>` backed by `@tanstack/react-table` with sticky header, left column pinning, keyboard handlers, `--status-*` integration, and `AlertDialog` confirmation.**
- [ ] **Step 4: Run `pnpm test` & `pnpm tsc --noEmit` to verify pass.**
- [ ] **Step 5: Atomic commit (`feat(table): build typed EnterpriseDataTable with 4 states, pinning, and keyboard nav`).**

---

### Task 4: Remit `/design-system` Showcase Update (Approval Checkpoint)

**Files:**
- Modify: `frontend/app/design-system/page.tsx`

- [ ] **Step 1: Update `/design-system` with Remit opening statement, 3 colour rows (`Surfaces`, `Ink`, `Status`), `Google Sans` + `Google Sans Code` specimens, crisp light `AppSidebar` rail preview, live `EnterpriseDataTable` preview, `PaddyHydrology3D` specimen, and motion/button micro-interaction demos.**
- [ ] **Step 2: Run `pnpm tsc --noEmit`, `pnpm lint`, `pnpm test`, and `pnpm build` to verify zero errors.**
- [ ] **Step 3: Atomic commit (`feat(design-system): align /design-system to Remit 3-row palette, Google Sans, 3D cutaway, and table spec`) and pause for user sign-off on `/design-system`.**

---

### Task 5: Custom Light Navigation Shell (`PortalShell` + `AppSidebar`)

**Files:**
- Modify: `frontend/components/shared/PortalShell.tsx`, `frontend/components/shared/AppSidebar.tsx`, `frontend/components/shared/DemoController.tsx`
- Create: `frontend/components/shared/PortalBreadcrumbHeader.tsx`
- Test: `frontend/components/shared/__tests__/AppSidebar.test.tsx`

- [ ] **Step 1: Write failing tests for light `AppSidebar` collapse/expand rail, `3px` `--brand` left edge active indicator, uppercase group labels, cooperative workspace switcher, pinned footer controls, and persona switching.**
- [ ] **Step 2: Run `pnpm test` to verify failing test.**
- [ ] **Step 3: Implement redesigned `AppSidebar`, `PortalShell` (with mobile drawer + bottom tab bar `>=44px`), `PortalBreadcrumbHeader`, and clean token-aligned `DemoController`.**
- [ ] **Step 4: Run `pnpm test` & `pnpm tsc --noEmit` to verify pass.**
- [ ] **Step 5: Atomic commit (`feat(shell): redesign PortalShell and light AppSidebar rail with 3px active indicator`).**

---

### Task 6: App Mode Portals (`/dashboard`, `/verifier`, `/finance`)

**Files:**
- Modify: `frontend/app/dashboard/page.tsx`, `frontend/components/dashboard/PlotsTable.tsx`, `PlotSpotlightCard.tsx`, `WaterLevelChart.tsx`, `SensorSimulatorBar.tsx`, `RegisterPlotModal.tsx`, `PlotMap.tsx`
- Modify: `frontend/app/verifier/page.tsx`, `frontend/components/verifier/AnomalyQueueTable.tsx`, `EvidencePackageCard.tsx`, `SatelliteCrossCheckCard.tsx`, `EvidencePreviewModal.tsx`, `ExportEvidenceModal.tsx`
- Modify: `frontend/app/finance/page.tsx`, `frontend/components/finance/PaymentsLedgerTable.tsx`, `SplitVisualizer.tsx`, `TriggerPayoutModal.tsx`
- Modify: `frontend/components/farmer/UssdMockModal.tsx`
- Remove/deprecate unused metric-card grids (`MetricCards`, `VerifierMetricCards`, `FinanceMetricCards`) from primary views in favor of compact inline context strips + primary work surfaces.
- Test: `frontend/components/dashboard/__tests__/PlotsTable.test.tsx`, `frontend/components/verifier/__tests__/AnomalyQueueTable.test.tsx`, `frontend/components/finance/__tests__/PaymentsLedgerTable.test.tsx`

- [ ] **Step 1: Write failing tests for each portal's table actions, `AlertDialog` confirmations, error/retry recovery, and `/dashboard` plot selection syncing with `PaddyHydrology3D`.**
- [ ] **Step 2: Run `pnpm test` to verify failing tests.**
- [ ] **Step 3: Refactor `/dashboard` (Map + `PaddyHydrology3D` + `PlotsTable` primary work surface), `/verifier` (`AnomalyQueueTable` + Radar Cross-Check + Export), and `/finance` (`PaymentsLedgerTable` + 70/15/15 split + Sandbox Trigger) strictly using `@tabler/icons-react`, `Google Sans` 400/500, and Remit tokens.**
- [ ] **Step 4: Run `pnpm test` & `pnpm tsc --noEmit` to verify pass.**
- [ ] **Step 5: Atomic commit per portal (`feat(dashboard): ...`, `feat(verifier): ...`, `feat(finance): ...`).**

---

### Task 7: Site Mode & Auth Redesign (`/`, `/auth/login`, `/auth/register`)

**Files:**
- Modify: `frontend/app/page.tsx`, `frontend/components/landing/LandingNavbar.tsx`, `HeroSection.tsx`, `ProblemSection.tsx`, `AwdExplainerSection.tsx`, `HowItWorksSection.tsx`, `PayoutSplitPreview.tsx`, `ClaimsFaq.tsx`, `ClosingCtaSection.tsx`, `LandingFooter.tsx`
- Modify: `frontend/components/auth/AuthLayout.tsx`, `LoginForm.tsx`, `RegisterForm.tsx`
- Test: `frontend/components/landing/__tests__/HeroAndFaq.test.tsx`, `frontend/components/auth/__tests__/AuthForms.test.tsx`

- [ ] **Step 1: Write failing tests for Hero 3D cutaway toggle (`+5.0 cm` ↔ `-15.0 cm`), FAQ accordion keyboard expand/collapse (first open), and Login/Register demo persona preset + validation.**
- [ ] **Step 2: Run `pnpm test` to verify failing tests.**
- [ ] **Step 3: Refactor `/` into the streamlined 7-section Dailo/Signal Sales rhythm (fixing all 7 unused-import lint warnings, removing redundant sections/eyebrows, embedding `PaddyHydrology3D` in the peeking hero preview) and redesign `/auth/login` + `/auth/register` with the architectural MRV context rail & flat `FieldGroup` forms.**
- [ ] **Step 4: Run `pnpm test`, `pnpm tsc --noEmit`, `pnpm lint`, and `pnpm build` to verify full pass.**
- [ ] **Step 5: Atomic commits (`feat(landing): redesign 7-section landing with interactive 3D hero preview`, `feat(auth): redesign login and register with architectural MRV rail`).**

---

### Task 8: Responsive, Differential Review & Final Verification + Push Branch

- [ ] **Step 1: Audit mobile/tablet responsiveness, long names, empty/error states, `prefers-reduced-motion`, and run `code-review`, `differential-review`, and `sharp-edges` checks.**
- [ ] **Step 2: Run final `pnpm tsc --noEmit`, `pnpm lint`, `pnpm test`, and `pnpm build` (`verification-before-completion`).**
- [ ] **Step 3: Push `feat/frontend-unslop-3d-enterprise-table` to `origin` (`git push -u origin feat/frontend-unslop-3d-enterprise-table`) and deliver `/pr` + `/handoff` + Engineering Breakdown.**
