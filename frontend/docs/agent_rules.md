# CarbonTensor Frontend Agent Rules

## 1. Directory Lock & Environment Boundaries
- **Strict Directory Isolation**: Operate strictly within `frontend/` for application code and frontend docs.
- **Forbidden Traversal**: Never inspect, edit, or touch `backend/` when executing frontend tasks.
- **Package Manager Invariant**: Use `pnpm` exclusively. Never run `npm` or `yarn`.

## 2. Token & Context Efficiency
- Rely on `design/prd.md`, `design/app-map.md`, `design/design.md`, `docs/STATE.md`, and `docs/agent_rules.md` for context, active task state, and constraints.
- Read `docs/architecture.md` and `docs/decisions.md` when designing interfaces, components, or state boundaries.

## 3. Brand Tokens & Design Architecture
- **Remit 3-Row Token System**:
  - **Surfaces**: `--background` (`#F8F7FA`), `--card` (`#FFFFFF`), `--muted` (`#F0EEF4`), `--border` (`#E2DFEA`).
  - **Ink & Brand**: `--foreground` (`#161321`), `--muted-foreground` (`#484368`), `--subtle` (`#685E8A`), `--brand` (`#0B4D25`, hover `#1B5C2D`, tint `#EAF3ED`), conversion `--accent` (`#F15A24`, hover `#CE4312`).
  - **Status (`--status-*`)**: High-contrast paired tokens for `success`, `warning`, `error`, and `info` (one color pair per domain state).
- **Cartographic Map & 3D Layering**:
  - Map boundaries and rice paddy plots must use cartographic green shading, clear plot borders, and high-legibility spatial overlays.
  - 3D AWD Paddy Hydrology Cutaway scenes must read from CSS tokens, run `frameloop="demand"`, pause offscreen / under `prefers-reduced-motion`, and degrade cleanly to an SVG cutaway if WebGL is unavailable.
- **Typography & Numbers**:
  - `Google Sans` (`--font-sans`) paired with `Google Sans Code` (`--font-mono`), strictly weights `400` (Regular) and `500` (Medium) only.
  - Always apply `.tabular-nums` (`font-variant-numeric: tabular-nums`) to dates, carbon metrics, currency values, sensor readings, and coordinate grids.

## 4. Anti-Slop Ban List
- **NO generic gradient blobs**: No decorative blur circles (`backdrop-blur-3xl`, multi-stop decorative gradients).
- **NO glassmorphism**: Use solid canvas/card backgrounds with crisp `1px` borders (`var(--border)`).
- **NO emoji icons**: Use `@tabler/icons-react` exclusively with consistent `1.5px` stroke width.
- **NO bouncing springs / gratuitous physics**: Use named transitions (`--duration-fast: 150ms`, `--duration-base: 200ms`, `--ease-out`).
- **NO raw un-derived hex codes**: All colors in markup and styles must use semantic Tailwind tokens or defined CSS custom properties.
- **NO hover box-shadows or card-in-card clutter**: Use border/background color shifts and icon slide micro-interactions.
- **NO generic AI templates**: Never ship `sidebar + header + 4 equal metric cards + 2 charts` or `1M+/99.9%/24/7` filler stats.

## 5. Strict Honesty Copy Rules
- **No buzzwords**: Ban terms like "revolutionize", "unlock", "cutting-edge", "game-changing", "disrupt", "seamless".
- **Carbon accounting clarity**: Carbon tonnage must ALWAYS be labeled as `tCO₂e (est.)`. Never present estimated avoided methane as certified credits without qualification.
- **Banking simulation labeling**: Payout interfaces and transaction references must explicitly state `Access Bank Sandbox (Simulated)`.
- **Remote sensing caveats**: Satellite verification overlays must clearly state `Sentinel-1 Radar Cross-Check (Sample)`.
