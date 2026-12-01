# 0001: Headless Enterprise Data Table, Demand-Driven R3F 3D Cutaway, and Zod Domain Boundaries

Status: accepted

## Context

CarbonTensor's App Mode (`/dashboard`, `/verifier`, `/finance`) previously rendered three separate hand-rolled HTML tables lacking keyboard navigation, column pinning, density switching, bulk confirmations, or explicit error recovery, while paddy hydrology was shown only as 2D Leaflet polygons and static SVG bars. We needed to decide how to introduce enterprise table capabilities, interactive 3D hydrology clarity, and runtime schema safety without slowing Next.js 16 route transitions or breaking low-power / non-WebGL browsers.

## Decision

1. **One shared headless `EnterpriseDataTable<TData>` powered by `@tanstack/react-table`** rather than duplicating sorting/pinning/selection logic in three tables or adopting a heavy grid suite; portal tables declare typed columns, bulk actions, and `AlertDialog` confirmations declaratively.
2. **Demand-driven React Three Fiber (`@react-three/fiber`, `@react-three/drei`, `three`) for an interactive 3D AWD Paddy Hydrology & Piezometer Cutaway** paired *alongside* Leaflet rather than replacing Leaflet's 2D GeoJSON parcel map with 3D terrain; the Canvas runs `frameloop="demand"`, pauses via `IntersectionObserver` when offscreen, freezes under `prefers-reduced-motion`, and degrades to a crisp SVG cutaway when WebGL is unavailable.
3. **Strict `zod` schemas at the domain/API boundary** (`frontend/lib/schemas.ts`) mirroring `types/index.ts` and `GLOSSARY.md` so mock fallbacks and DRF responses cannot leak malformed enums or NaN telemetry into tables or 3D uniforms.

## Consequences

- Adding `@tanstack/react-table`, `three`, `@react-three/fiber`, `@react-three/drei`, and `zod` increases bundle modularity requirements: the 3D cutaway must be dynamically imported (`ssr: false`) so server/static renders and non-WebGL environments never fail.
- All three portal tables share identical keyboard navigation, `--status-*` badge mapping, 4-state handling (`loading`, `empty`, `error` + retry, `populated`), and confirmation ergonomics, while keeping `PlotsTable` GIS map coupling intact via plot selection callbacks.
