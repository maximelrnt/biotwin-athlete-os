# BioTwin Athlete OS v2 — 14-Day Continuous Autonomous Implementation Plan

> **For agentic workers (Low-Token Optimized):** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` (recommended for low-token native loop) or `superpowers:subagent-driven-development`. Steps use checkbox (`- [ ]`) syntax mirrored in `docs/superpowers/plans/PROGRESS_TRACKER.md`.

**Goal:** Transform BioTwin into an 8-module, 5-theme **Athlete Operating System & Interactive 3D Physiological Digital Twin** with real NumPy/SciPy endurance analytics, Dot-Matrix LED workout execution, 27-week macrocycle planning, habit-to-HRV correlation, editorial weekly physiological letters, force-directed Athlete Brain graph, and an Ignitron-style Multi-Agent X-Ray Blueprint overlay.

**Architecture:** Extends Phase 1 (`feat/connections-fusion`) with non-destructive SQLite v2 tables, pure `domain/` sports-science calculators (`<= 120` lines/file), thin FastAPI `/api/v1/os|analytics|race-plan|lifestyle|brain` routers, strict `@biotwin/shared-types` DTOs (`0 any`), CSS-variable 5-theme engine (`Glass`, `Night`, `Kinetic`, `Editorial`, `Calm`), zero-dependency SVG/Canvas scientific charts, a procedural 3D WebGL anatomical twin pulsing at Resting HR, and a live DOM-scanning multi-agent X-Ray overlay.

**Tech Stack:** TypeScript 5 (`strict: true`), Next.js 14.2 (`App Router`), React 18, Tailwind CSS 3 + CSS Custom Properties, HTML5 Canvas 2D / WebGL, Python 3.12+, FastAPI, Pydantic v2, NumPy, SciPy, SQLite3 (`WAL` mode), Pytest + HTTPX.

**Spec:** `docs/superpowers/specs/2026-12-19-biotwin-athlete-os-v2-design.md`  
**User Decisions:** `docs/superpowers/plans/DECISION_CHECKLIST.md`  
**Live State Machine:** `docs/superpowers/plans/PROGRESS_TRACKER.md`

---

## Global Constraints & Windows PowerShell Execution Rules (READ FIRST — SAVES TOKENS)

1. **NON-STOP AUTONOMOUS LOOP:** Do **NOT** stop after finishing one task or one sprint to ask *"Should I proceed?"*. Read `PROGRESS_TRACKER.md`, pick the first `[ ]` day, execute all steps, run all verification gates, tick `[x]` in `PROGRESS_TRACKER.md`, sync `README.md`, commit & push the stacked branch, and immediately proceed to the next `[ ]` day until **Day 14 (`D14`) is `[x]`**. Stop early **only** on an unrecoverable blocker (missing external credential required by user override or hardware failure).
2. **TOKEN ECONOMY RULES FOR LIGHTER MODELS:**
   - Never read the entire plan at once in fresh sessions: read `PROGRESS_TRACKER.md` + `DECISION_CHECKLIST.md` first, then read **only** the `### Day N` section you are executing (`StartLine` / `EndLine`).
   - Issue parallel `read_file` / `write_file` calls in batches (3–6 files per turn) instead of 1 file per turn.
   - Never re-run full test suites after every single file write; write the unit's test + implementation files, then run one combined verification command at the end of the Day.
3. **WINDOWS POWERSHELL COMMAND SYNTAX (CRITICAL — AVOID PARSER ERRORS):**
   - In PowerShell (`pwsh`), **never** chain `$env:FOO="bar" && cmd`. Use semicolons `;`:
     ```powershell
     $env:COREPACK_ENABLE_DOWNLOAD_PROMPT = "0"; Set-Location "<WORKTREE_PATH>"; corepack pnpm --filter web exec tsc --noEmit
     ```
   - `uv` may not be on global Windows `PATH`; always invoke Python via the engine `.venv` directly (or symlink/junction `.venv` from `.worktrees/feat-connections-fusion/services/physiological-engine/.venv`):
     ```powershell
     Set-Location "<WORKTREE_PATH>\services\physiological-engine"; .\.venv\Scripts\python.exe -m pytest -v
     ```
4. **HARD CODE RULES (`AGENTS.md` & `GEMINI.md`):**
   - **Max 120 lines per code file** (`.ts`, `.tsx`, `.py`, `.mjs`). Check every modified file with `(Get-Content <file>).Count` before committing. Target `45–95` lines.
   - **Single Responsibility:** One React component, one hook, one domain formula/class, or one use case per file.
   - **Zero `any`:** Every frontend ↔ backend payload must be imported from `@biotwin/shared-types`.
   - **Zero `fetch()` inside `presentation/`:** All HTTP calls live in `infrastructure/adapters/` consumed by `application/hooks/`.
   - **Zero direct commits on `main` & Non-Blocking PR Creation:** Use stacked git worktrees (`feat/s01-os-shell` → `feat/s02-endurance-science` → ... → `feat/s07-brain-xray-polish`), pushing each branch to `origin`. **IMPORTANT FOR AUTONOMOUS RUNS:** Always create PRs using the `gh pr create` CLI command via `run_command` (e.g. `gh pr create --base <base> --head <head> --title "..." --body "..."`) — **NEVER** call the MCP `create_pull_request` tool during autonomous runs because it renders a blocking UI form that halts non-stop execution! On Day 1 Step 1, also check `gh pr list --head feat/connections-fusion` and open PR #1 (`feat/connections-fusion` → `main`) via `gh pr create` if not yet open.
   - **Mandatory `README.md` Sync:** At the end of every Day/Sprint, run `node scripts/readme/sync.mjs`, update `PROGRESS` & `PROGRESS-LOG` in `README.md`, and amend/commit cleanly.

## Review Focus (Top 5 Edge Cases Pinned in Tests)

1. **Zero-workout / cold-start division-by-zero in ACWR, Monotony & EF Regression:** When `CTL == 0`, `std_trimp == 0`, or `< 2` dew-point samples exist, `workload_ratios.py` and `environmental_efficiency.py` must clamp denominators (`max(ctl, 10.0)`, `max(std, 5.0)`) and return `slope: 0.0` instead of `NaN` / `Infinity` (pinned in Day 3 & Day 4 tests).
2. **SSR Hydration & `window` / `WebGLRenderingContext` availability in Next.js 14:** `BioTwin3dCanvas`, `ForceGraphCanvas`, `ThemeSwitcherPill`, and `AgentXRayOverlay` must guard `window`/`document`/`localStorage` inside `useEffect` and cancel `requestAnimationFrame` on unmount so `next build` passes cleanly with zero hydration errors (pinned in Day 1, Day 7, Day 13, Day 14).
3. **Idempotent 42-Day Demo Seeder (`POST /api/v1/os/seed-demo`):** Running demo seed twice or after user CSV imports must use `INSERT OR IGNORE` / deterministic `external_id` upserts so workouts, habits, and race sessions never duplicate or overwrite custom user records (pinned in Day 9 & Day 11 tests).
4. **SQLite Windows File-Lock Leak (`WinError 32`):** Every new repository method in `infrastructure/persistence/sqlite/` must wrap `sqlite3.connect` in `with contextlib.closing(sqlite3.connect(...)) as conn:` with `PRAGMA journal_mode=WAL;` so temporary test DBs delete cleanly on Windows (pinned in Day 9, Day 11, Day 13 tests).
5. **120-Line Ceiling Regression on Rich SVG/Canvas Components:** Complex views (`AnalyticsProPanel`, `BioTwin3dCanvas`, `AgentXRayOverlay`) must split geometry/math helpers (`*.ts`) from canvas/SVG renderers (`*.tsx`) so no file ever crosses `120` lines (enforced by automated line-count assertion test in Day 14).

---

## SEMAINE 1 — Design System 5 Thèmes, Science de l'Endurance Pro & Jumeau 3D WebGL

### Day 1 (`D01` · Sprint 1A): Stacked Worktree Setup, 5-Theme Engine & Frosted OS Shell

**Branch & Worktree:** Create `.worktrees/feat-s01-os-shell` on branch `feat/s01-os-shell` from `docs/athlete-os-v2-master-plan` (which includes `feat/connections-fusion`). Link/copy Python `.venv` and run `corepack pnpm install` in the worktree.

**Files:**
- Create: `packages/shared-types/src/os/theme.dto.ts`
- Create: `packages/shared-types/src/os/navigation.dto.ts`
- Modify: `packages/shared-types/src/index.ts`
- Modify: `apps/web/src/app/globals.css`
- Modify: `apps/web/src/app/layout.tsx`
- Create: `apps/web/src/modules/os-shell/application/hooks/useOsTheme.ts`
- Create: `apps/web/src/modules/os-shell/presentation/atoms/ThemeSwitcherPill.tsx`
- Create: `apps/web/src/modules/os-shell/presentation/atoms/NavRailIcon.tsx`
- Create: `apps/web/src/modules/os-shell/presentation/molecules/FrostedNavRail.tsx`
- Create: `apps/web/src/modules/os-shell/presentation/molecules/MobileBottomDock.tsx`
- Create: `apps/web/src/modules/os-shell/presentation/organisms/AthleteOsShell.tsx`

**Interfaces:**
- Produces:
  - `BioTwinThemeId = 'GLASS' | 'NIGHT' | 'KINETIC' | 'EDITORIAL' | 'CALM'`
  - `OsModuleId = 'HOME' | 'HEALTH' | 'ANALYTICS' | 'WORKOUTS' | 'RACE_PLAN' | 'FUELING_HABITS' | 'BRAIN' | 'CONNECTIONS_FUSION'`
  - `useOsTheme(): { theme: BioTwinThemeId; setTheme: (id: BioTwinThemeId) => void }`
  - `AthleteOsShell` props: `{ activeModule: OsModuleId; onSelectModule: (m: OsModuleId) => void; unresolvedConflicts: number; readinessScore: number; children: React.ReactNode }`

- [ ] **Step 1: Set up worktree `feat/s01-os-shell` and export `BioTwinThemeId` & `OsModuleId` DTOs**
  Create `theme.dto.ts` and `navigation.dto.ts` (`<= 45` lines each) and re-export in `packages/shared-types/src/index.ts`.
- [ ] **Step 2: Configure Google Fonts (`Plus_Jakarta_Sans`, `Instrument_Serif`, `JetBrains_Mono`) in `layout.tsx` and 5 CSS-variable themes in `globals.css`**
  Define `[data-theme="GLASS" | "NIGHT" | "KINETIC" | "EDITORIAL" | "CALM"]` tokens (`--bt-bg`, `--bt-surface`, `--bt-border`, `--bt-text`, `--bt-muted`, `--bt-accent`, `--bt-accent-2`, `--bt-glow`) plus `.bt-card` frosted-glass utility in `globals.css` (`<= 115` lines).
- [ ] **Step 3: Implement `useOsTheme`, `ThemeSwitcherPill`, `NavRailIcon`, `FrostedNavRail`, `MobileBottomDock`, and `AthleteOsShell`**
  Left vertical frosted-glass icon rail (`KR`/`BT` athlete badge + 8 modules + conflict badge pill) on `md+`, bottom floating dock on `<md`, top-right 5-theme live pill switcher.
- [ ] **Step 4: Verify TypeScript & line counts**
  Run `corepack pnpm --filter web exec tsc --noEmit` (exit 0) and confirm all new/modified files `<= 120` lines.

---

### Day 2 (`D02` · Sprint 1B): Cinematic Preloader, Theme Adaptation of Phase 1 Views & PR #2

**Files:**
- Create: `apps/web/src/modules/os-shell/presentation/molecules/CinematicPreloader.tsx`
- Create: `apps/web/src/modules/os-shell/presentation/molecules/ModulePlaceholderCard.tsx`
- Modify: `apps/web/src/modules/twin/presentation/organisms/BioTwinWorkspace.tsx`
- Modify: `apps/web/src/modules/twin/presentation/molecules/ReadinessKpiStrip.tsx`
- Modify: `apps/web/src/modules/connections/presentation/organisms/ConnectionsCatalogPanel.tsx`
- Modify: `apps/web/src/modules/fusion/presentation/organisms/FusionWorkshopPanel.tsx`

**Interfaces:**
- Consumes: `AthleteOsShell`, `OsModuleId`, `useUnifiedTwin`
- Produces: Unified 8-module routed workspace where `HOME` (initial feed + KPIs) and `CONNECTIONS_FUSION` (sub-toggle Connections / Fusion Workshop) already work end-to-end across all 5 themes, and upcoming modules (`HEALTH`, `ANALYTICS`, `WORKOUTS`, `RACE_PLAN`, `FUELING_HABITS`, `BRAIN`) render clean themed previews ready to be replaced in Sprints 2–7.

- [ ] **Step 1: Implement `CinematicPreloader.tsx` (`<= 85` lines)**
  900ms minimal matrix-line boot progress bar (`sessionStorage` key `'bt_booted_v2'` + instant `Passer` button + `prefers-reduced-motion` bypass).
- [ ] **Step 2: Upgrade `BioTwinWorkspace`, `ReadinessKpiStrip`, `ConnectionsCatalogPanel`, and `FusionWorkshopPanel` to `--bt-*` theme tokens inside `AthleteOsShell`**
  Ensure light theme (`CALM`), serif theme (`EDITORIAL`), terracotta (`KINETIC`), obsidian (`NIGHT`), and frosted (`GLASS`) all have crisp contrast.
- [ ] **Step 3: Build, test, sync `README.md`, update `PROGRESS_TRACKER.md`, push `feat/s01-os-shell` & open PR via `gh pr create`**
  Run `pytest -v`, `tsc --noEmit`, `next build`, `node scripts/readme/sync.mjs`, commit, push, and run `gh pr create --base feat/connections-fusion --head feat/s01-os-shell --title "feat(os-shell): 5-theme design system, frosted navigation rail and cinematic preloader" --body "..."`.

---

### Day 3 (`D03` · Sprint 2A): Python Endurance Science Domain (`PMC`, `ACWR`, `Monotony/Strain`, `Race Predictor`)

**Branch & Worktree:** Create `.worktrees/feat-s02-endurance-science` on branch `feat/s02-endurance-science` from `feat/s01-os-shell`.

**Files:**
- Create: `packages/shared-types/src/analytics/pmc.dto.ts`
- Create: `packages/shared-types/src/analytics/endurance-analytics.dto.ts`
- Modify: `packages/shared-types/src/index.ts`
- Create: `services/physiological-engine/src/domain/analytics/pmc_series.py`
- Create: `services/physiological-engine/src/domain/analytics/workload_ratios.py`
- Create: `services/physiological-engine/src/domain/analytics/race_predictor.py`
- Create: `services/physiological-engine/tests/domain/test_endurance_analytics.py`

**Interfaces:**
- Produces:
  - `compute_pmc_series(daily_trimp: list[tuple[str, float]]) -> list[PmcPoint]` (`ctl`, `atl`, `tsb`, `trimp`)
  - `compute_acwr_and_monotony(daily_trimp: list[float]) -> WorkloadRatioMetrics` (`acwr`, `zone`, `monotony`, `strain`, `weekly_load`)
  - `predict_endurance_races(vo2max: float, ctl: float, tsb: float, threshold_pace_sec_km: float) -> list[RacePredictionPoint]` (`5K`, `10K`, `SEMI`, `MARATHON`, `HALF_IRONMAN_70_3`)

- [ ] **Step 1: Write failing unit tests in `test_endurance_analytics.py` (including 0-load cold-start edge cases)**
  Assert exact EWMA `CTL/ATL/TSB` progression, `ACWR` clamping when `CTL < 10`, Foster monotony clamping when `std == 0`, and Riegel + TSB freshness modulation.
- [ ] **Step 2: Run `pytest tests/domain/test_endurance_analytics.py -v` and verify FAIL**
- [ ] **Step 3: Implement `pmc_series.py`, `workload_ratios.py`, `race_predictor.py`, and shared TypeScript DTOs**
- [ ] **Step 4: Run `pytest -v` and `tsc --noEmit` to verify PASS**

---

### Day 4 (`D04` · Sprint 2B): Radar 6 Axes, Environmental Windows, `/api/v1/analytics/pro` & `Health` Bento Tab

**Files:**
- Create: `services/physiological-engine/src/domain/analytics/environmental_efficiency.py`
- Create: `services/physiological-engine/src/domain/analytics/athlete_profile.py`
- Create: `services/physiological-engine/src/application/analytics/get_endurance_analytics.py`
- Create: `services/physiological-engine/src/interfaces/api/rest/v1/schemas/analytics_schemas.py`
- Create: `services/physiological-engine/src/interfaces/api/rest/v1/routers/analytics_router.py`
- Modify: `services/physiological-engine/src/interfaces/api/rest/v1/main.py`
- Create: `services/physiological-engine/tests/interfaces/test_analytics_api.py`
- Create: `apps/web/src/modules/health-bento/infrastructure/adapters/analyticsApiAdapter.ts`
- Create: `apps/web/src/modules/health-bento/application/hooks/useEnduranceAnalytics.ts`
- Create: `apps/web/src/modules/health-bento/presentation/molecules/AdaptationHeroCard.tsx`
- Create: `apps/web/src/modules/health-bento/presentation/molecules/SleepSevenNightsCard.tsx`
- Create: `apps/web/src/modules/health-bento/presentation/molecules/StressBubbleCard.tsx`
- Create: `apps/web/src/modules/health-bento/presentation/molecules/BodyBatteryGaugeCard.tsx`
- Create: `apps/web/src/modules/health-bento/presentation/molecules/RacePredictorCard.tsx`
- Create: `apps/web/src/modules/health-bento/presentation/organisms/HealthBentoPanel.tsx`
- Modify: `apps/web/src/modules/twin/presentation/organisms/BioTwinWorkspace.tsx`

- [ ] **Step 1: Write failing API & domain tests (`test_analytics_api.py`) for `GET /api/v1/analytics/pro`**
  Test 6-axis radar (`[0..100]`), `EF vs Dew Point` linear regression (`< 2` points returns `slope == 0.0`), 7-day weather window scorer, and health bento summary (`vo2max`, `fitnessAge`, `bodyBattery`, `sleep7Nights`, `stressSamples`).
- [ ] **Step 2: Implement domain calculators, `get_endurance_analytics.py` use case, Pydantic schemas, and `analytics_router.py`**
- [ ] **Step 3: Implement `analyticsApiAdapter.ts`, `useEnduranceAnalytics.ts`, and the 6 `health-bento/` React components (`<= 110` lines each)**
  Wire `HEALTH` module in `BioTwinWorkspace.tsx` (`"Ton corps s'adapte"` hero + `VO2max`, `Fitness Age`, `Sleep 7 Nights` bars, `HRV`, `Daily Stress` scatter bubbles, `Body Battery` arc gauge, `Race Predictor`).
- [ ] **Step 4: Verify (`pytest -v`, `tsc --noEmit`, `next build`), sync `README.md`, update `PROGRESS_TRACKER.md`, push & open stacked PR #3**

---

### Day 5 (`D05` · Sprint 3A): Frontend `Analytics Pro` Part 1 (Calendar Heatmap, PMC/Dose-Response & ACWR/Monotony)

**Branch & Worktree:** Create `.worktrees/feat-s03-analytics-pro-ui` on branch `feat/s03-analytics-pro-ui` from `feat/s02-endurance-science`.

**Files:**
- Create: `apps/web/src/modules/analytics-pro/presentation/atoms/SvgChartGrid.tsx`
- Create: `apps/web/src/modules/analytics-pro/presentation/molecules/CalendarHeatmapCard.tsx`
- Create: `apps/web/src/modules/analytics-pro/presentation/molecules/PmcTimelineCard.tsx`
- Create: `apps/web/src/modules/analytics-pro/presentation/molecules/DoseResponseScatterCard.tsx`
- Create: `apps/web/src/modules/analytics-pro/presentation/molecules/AcwrMonotonyCard.tsx`

- [ ] **Step 1: Build reusable responsive SVG grid atom `SvgChartGrid.tsx` (`<= 70` lines)**
- [ ] **Step 2: Build 90-day intensity `CalendarHeatmapCard.tsx` with hover tooltips (`TRIMP`, sport count, date)**
- [ ] **Step 3: Build `PmcTimelineCard.tsx` (`CTL` area, `ATL` line, `TSB` freshness band), `DoseResponseScatterCard.tsx`, and `AcwrMonotonyCard.tsx` (sweet-spot `0.8–1.3` green band + Foster coral strain bars)**
- [ ] **Step 4: Verify `tsc --noEmit` and check every file `<= 120` lines**

---

### Day 6 (`D06` · Sprint 3B): Frontend `Analytics Pro` Part 2 (6-Axis Radar, Dew Point Scatter, Wind Rose & 7-Day Windows)

**Files:**
- Create: `apps/web/src/modules/analytics-pro/presentation/molecules/AthleteRadarCard.tsx`
- Create: `apps/web/src/modules/analytics-pro/presentation/molecules/DewPointScatterCard.tsx`
- Create: `apps/web/src/modules/analytics-pro/presentation/molecules/WindRoseCard.tsx`
- Create: `apps/web/src/modules/analytics-pro/presentation/molecules/BestTrainingWindowsTable.tsx`
- Create: `apps/web/src/modules/analytics-pro/presentation/organisms/AnalyticsProPanel.tsx`
- Modify: `apps/web/src/modules/twin/presentation/organisms/BioTwinWorkspace.tsx`

- [ ] **Step 1: Implement hexagonal SVG `AthleteRadarCard.tsx` (6 axes + polygon glow) and `WindRoseCard.tsx` (8-sector polar diagram)**
- [ ] **Step 2: Implement `DewPointScatterCard.tsx` (mint scatter dots + dashed linear trendline + `R²` badge) and `BestTrainingWindowsTable.tsx` (7-day forecast with `Temp`, `Dew pt`, `Wind`, `Rain`, and optimal `Window` pills matching Reel #4)**
- [ ] **Step 3: Assemble `AnalyticsProPanel.tsx` and mount on `ANALYTICS` module in `BioTwinWorkspace.tsx`**
- [ ] **Step 4: Verify (`pytest -v`, `tsc --noEmit`, `next build`), sync `README.md`, update `PROGRESS_TRACKER.md`, push & open stacked PR #4**

---

### Day 7 (`D07` · Sprint 4A): 3D Bioluminescent Digital Twin Engine — Anatomical Geometry & Regional Load Domain

**Branch & Worktree:** Create `.worktrees/feat-s04-3d-digital-twin` on branch `feat/s04-3d-digital-twin` from `feat/s03-analytics-pro-ui`.

**Files:**
- Create: `packages/shared-types/src/twin/anatomical-load.dto.ts`
- Modify: `packages/shared-types/src/analytics/endurance-analytics.dto.ts`
- Modify: `packages/shared-types/src/index.ts`
- Create: `services/physiological-engine/src/domain/analytics/anatomical_load.py`
- Modify: `services/physiological-engine/src/application/analytics/get_endurance_analytics.py`
- Modify: `services/physiological-engine/src/interfaces/api/rest/v1/schemas/analytics_schemas.py`
- Create: `services/physiological-engine/tests/domain/test_anatomical_load.py`
- Create: `apps/web/src/modules/digital-twin-3d/domain/twinGeometry.ts`
- Create: `apps/web/src/modules/digital-twin-3d/domain/twinProjection.ts`

- [ ] **Step 1: Write failing test `test_anatomical_load.py` mapping running/cycling/swimming/strength TRIMP + HRV stress onto 6 body regions (`[0..1]` heat + cardiac pulse Hz)**
- [ ] **Step 2: Implement `anatomical_load.py` and expose `anatomicalLoad` inside `EnduranceAnalyticsDto`**
- [ ] **Step 3: Implement pure mathematical 3D point-cloud & wireframe human generator `twinGeometry.ts` (~1,600 tagged vertices + wireframe edges across 6 anatomical regions, `<= 115` lines) and perspective camera + cursor spring-displacement math `twinProjection.ts` (`<= 105` lines)**
- [ ] **Step 4: Run `pytest -v` and `tsc --noEmit`**

---

### Day 8 (`D08` · Sprint 4B): Interactive 3D Canvas Shader Dispersion, Heartbeat Wave & `Home Cockpit` Upgrade

**Files:**
- Create: `apps/web/src/modules/digital-twin-3d/presentation/atoms/AnatomicalRegionPill.tsx`
- Create: `apps/web/src/modules/digital-twin-3d/presentation/molecules/HeroReadinessBanner.tsx`
- Create: `apps/web/src/modules/digital-twin-3d/presentation/organisms/BioTwin3dCanvas.tsx`
- Create: `apps/web/src/modules/digital-twin-3d/presentation/organisms/HomeCockpitPanel.tsx`
- Modify: `apps/web/src/modules/twin/presentation/organisms/BioTwinWorkspace.tsx`

- [ ] **Step 1: Implement `BioTwin3dCanvas.tsx` (`<= 118` lines)**
  60fps `<canvas>` 3D renderer with auto-slow-orbit + drag rotation, radial thoracic heartbeat wave at `restingHrBpm / 60` Hz, cursor-reactive RGB chromatic dispersion (Reel #3 tribute), regional thermal fatigue colors, and click-to-inspect region selection. Properly cancels `requestAnimationFrame` on unmount.
- [ ] **Step 2: Implement editorial `HeroReadinessBanner.tsx` (`"Ta récupération est alignée. Readiness à {score}."` in `Instrument Serif` + status subcopy) and `HomeCockpitPanel.tsx` combining the 3D Twin, KPI strip, region inspector, and unified activity stream**
- [ ] **Step 3: Verify (`pytest -v`, `tsc --noEmit`, `next build`), sync `README.md`, update `PROGRESS_TRACKER.md`, push & open stacked PR #5**

---

## SEMAINE 2 — Plan de Course 27 Semaines, Exécuteur LED Tactile, Nutrition/Habitudes/Lettre, Brain Graph & Mode X-Ray Multi-Agents

### Day 9 (`D09` · Sprint 5A): SQLite v2 Schema, 27-Week Macrocycle Engine, Tested Zones & 42-Day Demo Seeder

**Branch & Worktree:** Create `.worktrees/feat-s05-race-plan-led-workouts` on branch `feat/s05-race-plan-led-workouts` from `feat/s04-3d-digital-twin`.

**Files:**
- Create: `packages/shared-types/src/race-plan/race-plan.dto.ts`
- Modify: `packages/shared-types/src/index.ts`
- Modify: `services/physiological-engine/src/infrastructure/persistence/sqlite/schema.py`
- Create: `services/physiological-engine/src/infrastructure/persistence/sqlite/race_plan_repository.py`
- Create: `services/physiological-engine/src/domain/training_plan/periodization_builder.py`
- Create: `services/physiological-engine/src/infrastructure/connectors/samples/demo_os_seeder.py`
- Create: `services/physiological-engine/src/application/training_plan/manage_race_plan.py`
- Create: `services/physiological-engine/src/interfaces/api/rest/v1/schemas/race_plan_schemas.py`
- Create: `services/physiological-engine/src/interfaces/api/rest/v1/routers/race_plan_router.py`
- Modify: `services/physiological-engine/src/interfaces/api/rest/v1/main.py`
- Create: `services/physiological-engine/tests/interfaces/test_race_plan_api.py`

- [ ] **Step 1: Write failing tests in `test_race_plan_api.py` for 27-week `THE BLOCK` generation, `PUT /api/v1/race-plan/zones`, `PATCH /api/v1/race-plan/sessions/{id}/steps` (interval circle toggle `✓ 1..6`), and idempotent `POST /api/v1/os/seed-demo` (twice -> zero duplicates)**
- [ ] **Step 2: Extend `schema.py` (`athlete_profiles`, `race_goals`, `planned_sessions`, `sleep_and_environment_logs`) and implement `race_plan_repository.py` using `contextlib.closing` + WAL**
- [ ] **Step 3: Implement `periodization_builder.py`, `demo_os_seeder.py` (42-day rich Garmin+Strava+Oura history + `"Sub-5:00 · 70.3"` 27-week block at Week 7 + Tuesday `6 × 1000 m · 4'05/km` threshold interval session), use cases, and `race_plan_router.py`**
- [ ] **Step 4: Run `pytest -v` and `tsc --noEmit`**

---

### Day 10 (`D10` · Sprint 5B): `Race Plan` Tab & Tactile Dot-Matrix LED Workout Companion (`Workouts` Tab)

**Files:**
- Create: `apps/web/src/modules/race-plan/infrastructure/adapters/racePlanApiAdapter.ts`
- Create: `apps/web/src/modules/race-plan/application/hooks/useRacePlan.ts`
- Create: `apps/web/src/modules/race-plan/presentation/molecules/MacrocycleBlockTimeline.tsx`
- Create: `apps/web/src/modules/race-plan/presentation/molecules/WeeklyColumnsGrid.tsx`
- Create: `apps/web/src/modules/race-plan/presentation/molecules/TestedZonesCard.tsx`
- Create: `apps/web/src/modules/race-plan/presentation/organisms/RacePlanPanel.tsx`
- Create: `apps/web/src/modules/workouts-led/presentation/atoms/LedMetricDisplay.tsx`
- Create: `apps/web/src/modules/workouts-led/presentation/molecules/IntervalStepCircles.tsx`
- Create: `apps/web/src/modules/workouts-led/presentation/molecules/LoadMixDonutCard.tsx`
- Create: `apps/web/src/modules/workouts-led/presentation/organisms/TactileIntervalCard.tsx`
- Create: `apps/web/src/modules/workouts-led/presentation/organisms/WorkoutsOsPanel.tsx`
- Modify: `apps/web/src/modules/twin/presentation/organisms/BioTwinWorkspace.tsx`

- [ ] **Step 1: Build `LedMetricDisplay.tsx` (crisp SVG/segmented dot-matrix LED numerals for `4'12 /km` with terracotta/kinetic glow, Reel #4 mobile tribute) and `IntervalStepCircles.tsx` (`✓ 1`, `✓ 2`, ..., `6` interactive buttons)**
- [ ] **Step 2: Build `TactileIntervalCard.tsx` (`L M M J V S D` weekday selector, burnt-orange gradient hero, `6 × 1000 m · 4'05/km`, cadence/recovery footer), `LoadMixDonutCard.tsx`, and `WorkoutsOsPanel.tsx`**
- [ ] **Step 3: Build `MacrocycleBlockTimeline.tsx` (`THE BLOCK` 27w horizontal phases + `W4/W10/W16 retest` & `NOW W7` pins), `WeeklyColumnsGrid.tsx` (`LUN–DIM`), `TestedZonesCard.tsx` (`FTP 226 W`, `Seuil 4'12/km`, `FC Seuil 167 bpm`, `CSS 1'52/100m` editable), and `RacePlanPanel.tsx`**
- [ ] **Step 4: Wire `WORKOUTS` & `RACE_PLAN` in `BioTwinWorkspace.tsx`, run `pytest -v`, `tsc --noEmit`, `next build`, sync `README.md`, update `PROGRESS_TRACKER.md`, push & open stacked PR #6**

---

### Day 11 (`D11` · Sprint 6A): Lifestyle Backend — Fueling Rule, Habit Streaks, HRV Correlation & Weekly Letter

**Branch & Worktree:** Create `.worktrees/feat-s06-lifestyle-weekly-letter` on branch `feat/s06-lifestyle-weekly-letter` from `feat/s05-race-plan-led-workouts`.

**Files:**
- Create: `packages/shared-types/src/lifestyle/lifestyle.dto.ts`
- Modify: `packages/shared-types/src/index.ts`
- Modify: `services/physiological-engine/src/infrastructure/persistence/sqlite/schema.py`
- Create: `services/physiological-engine/src/infrastructure/persistence/sqlite/lifestyle_repository.py`
- Create: `services/physiological-engine/src/domain/lifestyle/fueling_calculator.py`
- Create: `services/physiological-engine/src/domain/lifestyle/habit_correlation.py`
- Create: `services/physiological-engine/src/domain/lifestyle/weekly_letter_generator.py`
- Create: `services/physiological-engine/src/application/lifestyle/manage_lifestyle.py`
- Create: `services/physiological-engine/src/interfaces/api/rest/v1/schemas/lifestyle_schemas.py`
- Create: `services/physiological-engine/src/interfaces/api/rest/v1/routers/lifestyle_router.py`
- Modify: `services/physiological-engine/src/interfaces/api/rest/v1/main.py`
- Create: `services/physiological-engine/tests/interfaces/test_lifestyle_api.py`

- [ ] **Step 1: Write failing tests in `test_lifestyle_api.py` for carb fueling protocol (`30 -> 90 g/h` based on planned workout duration/zone), habit checkin toggle (`Hydratation 0..8`, `Magnésium`, `Mobilité`, `Sommeil`), habit → next-day HRV rMSSD delta calculation, 5-axis Life/Load Polar Balance, and editorial Weekly Letter generation**
- [ ] **Step 2: Extend `schema.py` (`daily_habits`, `habit_checkins`, `nutrition_logs`), implement `lifestyle_repository.py`, and seed 14 days of realistic habits/nutrition in `demo_os_seeder.py`**
- [ ] **Step 3: Implement `fueling_calculator.py`, `habit_correlation.py`, `weekly_letter_generator.py`, `manage_lifestyle.py`, and `lifestyle_router.py`**
- [ ] **Step 4: Run `pytest -v` and `tsc --noEmit`**

---

### Day 12 (`D12` · Sprint 6B): Frontend `Fueling & Habits`, Glowing Polar Balance Chart & `"Ta Semaine, en Une Lettre"`

**Files:**
- Create: `apps/web/src/modules/lifestyle-fueling/infrastructure/adapters/lifestyleApiAdapter.ts`
- Create: `apps/web/src/modules/lifestyle-fueling/application/hooks/useLifestyle.ts`
- Create: `apps/web/src/modules/lifestyle-fueling/presentation/molecules/DailyFuelingRingCard.tsx`
- Create: `apps/web/src/modules/lifestyle-fueling/presentation/molecules/CarbFuelRuleCard.tsx`
- Create: `apps/web/src/modules/lifestyle-fueling/presentation/molecules/HabitsChecklistCard.tsx`
- Create: `apps/web/src/modules/lifestyle-fueling/presentation/molecules/LifeBalancePolarCard.tsx`
- Create: `apps/web/src/modules/lifestyle-fueling/presentation/molecules/WeeklyLetterCard.tsx`
- Create: `apps/web/src/modules/lifestyle-fueling/presentation/organisms/LifestylePanel.tsx`
- Modify: `apps/web/src/modules/digital-twin-3d/presentation/organisms/HomeCockpitPanel.tsx`
- Modify: `apps/web/src/modules/twin/presentation/organisms/BioTwinWorkspace.tsx`

- [ ] **Step 1: Build `DailyFuelingRingCard.tsx` (`Protéines atteintes · 212 / 195 g` + circular SVG progress ring), `CarbFuelRuleCard.tsx` (`60 → 90 g/h` dual-source badge), and `HabitsChecklistCard.tsx` (8-glass water toggles, streak flames, and `+4.2 ms VFC` impact pill)**
- [ ] **Step 2: Build glowing pastel/neon radial `LifeBalancePolarCard.tsx` (Reel #2 tribute) and editorial serif `WeeklyLetterCard.tsx` (`"Cher athlète, j'ai observé ta physiologie cette semaine..."`)**
- [ ] **Step 3: Assemble `LifestylePanel.tsx` on `FUELING_HABITS` and surface `WeeklyLetterCard` + `LifeBalancePolarCard` inside `HomeCockpitPanel.tsx`**
- [ ] **Step 4: Verify (`pytest -v`, `tsc --noEmit`, `next build`), sync `README.md`, update `PROGRESS_TRACKER.md`, push & open stacked PR #7**

---

### Day 13 (`D13` · Sprint 7A): `Athlete Brain` Force-Directed Knowledge Graph & Physiological Query Engine

**Branch & Worktree:** Create `.worktrees/feat-s07-brain-xray-polish` on branch `feat/s07-brain-xray-polish` from `feat/s06-lifestyle-weekly-letter`.

**Files:**
- Create: `packages/shared-types/src/brain/athlete-brain.dto.ts`
- Modify: `packages/shared-types/src/index.ts`
- Modify: `services/physiological-engine/src/infrastructure/persistence/sqlite/schema.py`
- Create: `services/physiological-engine/src/infrastructure/persistence/sqlite/brain_repository.py`
- Create: `services/physiological-engine/src/domain/brain/brain_graph_builder.py`
- Create: `services/physiological-engine/src/domain/brain/brain_query_responder.py`
- Create: `services/physiological-engine/src/application/brain/manage_athlete_brain.py`
- Create: `services/physiological-engine/src/interfaces/api/rest/v1/schemas/brain_schemas.py`
- Create: `services/physiological-engine/src/interfaces/api/rest/v1/routers/brain_router.py`
- Modify: `services/physiological-engine/src/interfaces/api/rest/v1/main.py`
- Create: `services/physiological-engine/tests/interfaces/test_brain_api.py`
- Create: `apps/web/src/modules/athlete-brain/infrastructure/adapters/brainApiAdapter.ts`
- Create: `apps/web/src/modules/athlete-brain/application/hooks/useAthleteBrain.ts`
- Create: `apps/web/src/modules/athlete-brain/domain/forceSimulation.ts`
- Create: `apps/web/src/modules/athlete-brain/presentation/molecules/ForceGraphCanvas.tsx`
- Create: `apps/web/src/modules/athlete-brain/presentation/molecules/BrainMemoryList.tsx`
- Create: `apps/web/src/modules/athlete-brain/presentation/molecules/BrainCoachPromptBar.tsx`
- Create: `apps/web/src/modules/athlete-brain/presentation/organisms/AthleteBrainPanel.tsx`

- [ ] **Step 1: Write failing tests in `test_brain_api.py` for graph node/edge synthesis (`WORKOUT`, `HRV_ALERT`, `HABIT`, `RACE_MILESTONE`, `NOTE`), `POST /api/v1/brain/notes`, and deterministic `POST /api/v1/brain/query`**
- [ ] **Step 2: Implement `brain_repository.py`, `brain_graph_builder.py`, `brain_query_responder.py`, use cases, and `brain_router.py`**
- [ ] **Step 3: Implement physics `forceSimulation.ts` (`<= 95` lines, Coulomb repulsion + Hooke spring edges + node dragging) and interactive `<canvas>` `ForceGraphCanvas.tsx`, `BrainMemoryList.tsx` (`Remembers`), `BrainCoachPromptBar.tsx`, and `AthleteBrainPanel.tsx` (Reel #1 Brain tribute)**
- [ ] **Step 4: Run `pytest -v` and `tsc --noEmit`**

---

### Day 14 (`D14` · Sprint 7B): Signature `"Ignitron X-Ray / Multi-Agent Blueprint"` Overlay, Global Quality Gate & Final PR #8

**Files:**
- Create: `apps/web/src/modules/xray-agents/domain/agentTrajectories.ts`
- Create: `apps/web/src/modules/xray-agents/domain/domLayerScanner.ts`
- Create: `apps/web/src/modules/xray-agents/presentation/atoms/PixelRulersOverlay.tsx`
- Create: `apps/web/src/modules/xray-agents/presentation/atoms/AgentCursorSprite.tsx`
- Create: `apps/web/src/modules/xray-agents/presentation/molecules/BoundingBoxOverlay.tsx`
- Create: `apps/web/src/modules/xray-agents/presentation/molecules/AgentControlDock.tsx`
- Create: `apps/web/src/modules/xray-agents/presentation/organisms/AgentXRayOverlay.tsx`
- Modify: `apps/web/src/modules/os-shell/presentation/organisms/AthleteOsShell.tsx`
- Modify: `apps/web/src/modules/twin/presentation/organisms/BioTwinWorkspace.tsx`
- Create: `services/physiological-engine/tests/architecture/test_codebase_rules.py`

- [ ] **Step 1: Tag key UI cards across modules with `data-bt-layer="atom|molecule|organism"` and `data-bt-agent="..."`, then implement `domLayerScanner.ts` and `agentTrajectories.ts` (`8` autonomous named physiological agents)**
- [ ] **Step 2: Implement `PixelRulersOverlay.tsx`, `BoundingBoxOverlay.tsx` (Figma-blue `#0D99FF` outlines + `W × H` pixel badges), `AgentCursorSprite.tsx` (colored cursor arrows + comet trails), `AgentControlDock.tsx` (`8 agents | N / N layers | ▶ Tour | 1x / 2x | X-Ray`), and `AgentXRayOverlay.tsx` (Reel #5 `ignitrondev.space` tribute)**
- [ ] **Step 3: Write `test_codebase_rules.py` asserting automatically across the entire monorepo that EVERY `.py`, `.ts`, `.tsx`, `.mjs` source file is `<= 120` lines, zero `.ts/.tsx` files contain `: any` or `as any`, and zero files under `presentation/` call `fetch(`**
- [ ] **Step 4: Run Full Final Verification Suite, Live Browser Smoke Check, `README.md` Sync & Final PR #8**
  1. `pytest -v` (100% pass including `test_codebase_rules.py`).
  2. `corepack pnpm --filter web exec tsc --noEmit` & `corepack pnpm --filter web build` (exit 0).
  3. Launch FastAPI (`:8000`) + Next.js (`:3000`), trigger 1-click Demo Seed (`POST /api/v1/os/seed-demo`), verify all 8 OS modules, 5 live themes, 3D WebGL Twin pulse, LED interval step clicks, Brain graph, and X-Ray Multi-Agent Tour in the browser with zero console errors, then stop servers cleanly.
  4. Run `node scripts/readme/sync.mjs`, mark `D14` `[x]` in `PROGRESS_TRACKER.md`, update `README.md` `PROGRESS` & `PROGRESS-LOG`, commit, push `feat/s07-brain-xray-polish`, and open Final PR #8 via `gh pr create`.
