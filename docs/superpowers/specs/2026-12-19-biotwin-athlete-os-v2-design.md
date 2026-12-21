# BioTwin Athlete OS v2 — 3D Physiological Digital Twin & Endurance Intelligence Specification

**Date:** 2026-12-19  
**Project:** BioTwin (`bio_athlete`)  
**Base Foundation:** Builds directly on Phase 1 (`feat/connections-fusion` — 8-provider Connections Catalog, SSRF-safe CSV/URL/API Ingestion, SQLite WAL Repository, Overlap Fusion Workshop, Banister TRIMP/Impulse Engine).  
**Status:** Ready for User Checklist Validation & 14-Day Autonomous Execution

---

## 1. Vision & Benchmark Synthesis (Surpassing the 5 Reference Reels)

BioTwin evolves from a 3-tab data fusion dashboard into a flagship, portfolio-grade **Athlete Operating System & Interactive 3D Physiological Digital Twin** synthesizing and surpassing five visual/technical benchmarks:

| Reference Benchmark | Visual & UX DNA Extracted | How BioTwin OS v2 Surpasses It Technically & Visually |
| :--- | :--- | :--- |
| **1. Athlete OS** (`@krudd.jr`) | Frosted-glass left icon rail, **5 live themes** (`Glass`, `Calm`, `Editorial`, `Night`, `Kinetic`), Hero Readiness copy, Health Bento, 27-week `THE BLOCK` Race Plan + 7-day grid + Tested Zones, Nutrition `Fuel Rule`, Force-Directed `Brain` Graph. | Replaces static hardcoded Claude Artifact data with **real SQLite WAL persistence**, multi-app deduplicated workouts/HRV, live Python recalculations, and interactive persistence on every widget. |
| **2. Holistic Vision & Habits** (`@miss.anastasita`) | Editorial serif + uppercase micro-label typography, frosted glass, `TODAY'S HABITS` & supplements (`Hydration 0/8`, `Magnesium`) with streak flames, glowing **Polar Balance Chart**, skeleton-to-live entrance motion, `"Your Week, in a Letter"`. | Computes real **Habit → Next-Day HRV rMSSD correlations** in Python and generates `"Ta Semaine Physiologique, en Une Lettre"` dynamically from real Banister CTL/ATL/TSB, HRV delta, sleep, and habit streaks. |
| **3. WebGL 3D Shader Portfolio** (`@_fojciko`) | Fast minimal preloader, interactive **3D matrix/wireframe human mesh**, cursor-reactive RGB chromatic dispersion ripples, spatial 3D card tilt. | Embeds a real-time **3D Bioluminescent Physiological Twin** (`<canvas>` WebGL/3D engine, zero external `.glb` network failure risk) pulsing at exact `Resting HR`, colored by regional sport fatigue & HRV coherence, clickable by body system. |
| **4. Endurance Science & LED Workout UI** (`@alexandreora`) | Pro analytics grid (`Calendar Heatmap`, `Dose-Response`, `6-Axis Radar`, `EF vs Dew Point` trendline, `Wind Rose`, `Next 7 Days Weather Windows`, `ACWR`, `Monotony & Strain`, `Aerobic Decoupling`) + Mobile terracotta card with **Dot-Matrix LED numerals** (`4'12 /km`) & `✓ 1..6` interval circles. | Implements real **NumPy/SciPy sports science formulas** in `domain/analytics/` and a live **Tactile LED Session Companion** where checking off interval circles updates session completion and daily strain. |
| **5. Multi-Agent Live Blueprint** (`@xiaobima___` / `ignitrondev.space`) | Floating bottom dock (`N agents \| X / Y layers \| Tour \| 1x`), pixel rulers, Figma-blue `#0D99FF` bounding boxes (`W × H`), multi-colored autonomous agent cursors with comet trails. | Adds a toggleable **"BioTwin X-Ray / Multi-Agent Pipeline Replay"** dock visualizing BioTwin's real DDD layers (`atom`/`molecule`/`organism`/`domain`) and 8 physiological agents auditing live DOM cards. |

---

## 2. Non-Negotiable Engineering Constraints (`AGENTS.md` & `GEMINI.md`)

Every task in the 14-day plan obeys these hard constraints without exception:
1. **Git Workflow:** Never commit directly to `main`. Every sprint runs in an isolated git worktree (`git worktree add .worktrees/feat-sXX-<slug> -b feat/sXX-<slug> <base>`) and integrates via Pull Request.
2. **120-Line Ceiling & SRP:** Strictly `<= 120` lines per code file (target `40–95` lines). One React component, one hook, one domain formula/class, or one use case per file.
3. **Strict Typing:** Zero TypeScript `any`, zero unchecked `as unknown as` casts. All frontend ↔ backend payloads must be declared in `packages/shared-types` (`@biotwin/shared-types`).
4. **Clean Architecture / DDD:**
   - `domain/`: pure math & entities only (zero I/O, zero SQLite, zero HTTP).
   - `application/`: use cases orchestrating repositories and `domain/`.
   - `infrastructure/`: SQLite WAL (`contextlib.closing`, parameterized `?` SQL), SSRF-safe HTTP fetchers, normalizers.
   - `interfaces/` & `presentation/`: thin FastAPI routers; React `atoms/`, `molecules/`, `organisms/` with **zero direct `fetch()`** (all network I/O goes through `adapters/` and `hooks/`).
5. **Zero-Fragility Frontend Dependencies:**
   - All scientific charts (Radar, Polar, Heatmaps, ACWR, CTL/ATL/TSB, Scatter + Regression, Wind Rose) are built as deterministic **SVG / Canvas 2D React components** styled via CSS variables—zero third-party charting SSR hydration crashes.
   - The 3D Digital Twin and Force-Directed Brain Graph use pure client-side **HTML5 `<canvas>` / WebGL2** with `requestAnimationFrame` cleanup and `prefers-reduced-motion` support—zero external 3D asset fetch failures.
6. **Mandatory Verification & Traceability:**
   - Before every commit/PR: `pytest -v` (100% pass), `tsc --noEmit` (exit 0), `next build` (exit 0), line-count check (`<= 120` lines across all `.ts/.tsx/.py` files), `node scripts/readme/sync.mjs`, and `PROGRESS_TRACKER.md` update.

---

## 3. Visual Design System & 5 Live Themes

### 3.1 Typography (`next/font/google` + Pure CSS Dot-Matrix LED)
- `--font-sans`: `Plus Jakarta Sans` or `Inter` (UI labels, micro-badges, body copy).
- `--font-serif`: `Instrument Serif` (Editorial hero headlines: *"Recovery is on track."*, *"Ta Semaine, en Une Lettre"*).
- `--font-mono`: `JetBrains Mono` ( tabular physiological metrics, timestamps, X-Ray `W × H` badges).
- `.font-led-matrix`: Custom crisp segmented/dot-matrix numeric renderer (`font-variant-numeric: tabular-nums`, glowing `text-shadow`, optional SVG dot-matrix atom `LedMetricDisplay.tsx` for oversized workout paces like `4'12 /km`).

### 3.2 CSS Variable Theme Tokens (`data-theme` on root shell, persisted in `localStorage`)

| Theme ID | `--bt-bg` | `--bt-surface` | `--bt-border` | `--bt-text` | `--bt-accent` | `--bt-accent-2` | Visual Signature |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `GLASS` *(Default)* | `#080D16` + alpine radial mesh | `rgba(17, 25, 40, 0.58)` (`blur(20px)`) | `rgba(255, 255, 255, 0.11)` | `#F8FAFC` | `#38BDF8` (Sky) | `#34D399` (Emerald) | Translucent frosted bento over moody alpine gradient |
| `NIGHT` | `#0B0E14` | `#131922` | `#212B3A` | `#F1F5F9` | `#2DD4BF` (Mint) | `#FB7185` (Coral) | High-density Garmin/Ironman dark telemetry |
| `KINETIC` | `#0E0C0B` | `#1A1412` | `#33241D` | `#FFF7ED` | `#F97316` (Terracotta) | `#FBBF24` (Amber) | Warm burnt-orange glow & LED interval intensity |
| `EDITORIAL` | `#262035` → `#372E4D` | `rgba(255, 255, 255, 0.08)` (`blur(18px)`) | `rgba(237, 233, 220, 0.16)` | `#EDE9DC` | `#C4B5FD` (Lilac) | `#A7F3D0` (Sage) | Serif display headings + soft ivory luxury |
| `CALM` | `#EAEAE5` | `#FFFFFF` | `#D6D5CD` | `#141413` | `#059669` (Forest) | `#0284C7` (Cobalt) | Crisp Swiss daylight gallery contrast |

---

## 4. Domain Mathematics & Sports Science Engine (`services/physiological-engine/src/domain/`)

All calculations live in small (`<= 90` lines), unit-tested pure Python modules:

1. **Banister Performance Management Chart (`pmc_series.py`)**:
   - Daily series over window $t \in [0, N]$:
     $$\text{CTL}_t = \text{CTL}_{t-1} + \frac{\text{TRIMP}_t - \text{CTL}_{t-1}}{42}, \quad \text{ATL}_t = \text{ATL}_{t-1} + \frac{\text{TRIMP}_t - \text{ATL}_{t-1}}{7}, \quad \text{TSB}_t = \text{CTL}_t - \text{ATL}_t$$
   - Normalized `readiness_score` $\in [0, 100]$ blending $\text{TSB}_t$ (`45%`), 7-day HRV rMSSD Z-score ratio (`40%`), and Sleep/Resting-HR recovery (`15%`).
2. **Acute:Chronic Workload Ratio & Foster Monotony/Strain (`workload_ratios.py`)**:
   - $\text{ACWR}_t = \frac{\text{ATL}_t}{\max(\text{CTL}_t, 10.0)}$ with clinical zones: `< 0.8` (*Under-loaded*), `0.8–1.3` (*Sweet Spot*), `1.3–1.5` (*Caution*), `> 1.5` (*High Injury Risk*).
   - 7-day `Monotony` $= \frac{\mu_{\text{TRIMP},7d}}{\max(\sigma_{\text{TRIMP},7d}, 5.0)}$; `Strain` $= \text{WeeklyLoad}_{7d} \times \text{Monotony}$.
3. **Aerobic Efficiency, Environmental Dew-Point Regression & 7-Day Windows (`environmental_efficiency.py`)**:
   - Efficiency Factor $\text{EF} = \frac{\text{NormalizedOutput (speed m/min or power W)}}{\text{HR}_{\text{avg}}}$, Aerobic Decoupling $\%$.
   - Linear least-squares fit (`numpy.polyfit`) of $\text{EF}$ against `dew_point_c` + deterministic 7-day hourly/daily weather window scorer (`Optimal` / `Moderate` / `Heat-Strain` slots).
4. **6-Axis Athlete Radar & Endurance Race Predictor (`athlete_profile.py`, `race_predictor.py`)**:
   - 6 normalized `[0..100]` axes: `Aerobic Base`, `Threshold`, `VO2 Kinetics`, `Muscular Durability`, `Autonomic Recovery`, `Consistency`.
   - Riegel endurance projection $T_2 = T_1 \cdot (D_2 / D_1)^{1.06}$ dynamically modulated by current `CTL` durability factor and `TSB` freshness (`5K`, `10K`, `Half Marathon`, `Marathon`, `70.3 Triathlon`).
5. **Regional Anatomical Fatigue Mapping for 3D Twin (`anatomical_load.py`)**:
   - Maps recent 7-day sport-weighted TRIMP + HRV stress onto 6 anatomical subsystems (`CARDIAC_CORE`, `CNS_SPINE`, `QUADS_GLUTES`, `CALVES_ACHILLES`, `UPPER_PULL_SHOULDERS`, `CORE_STABILITY`) returning `[0.0 .. 1.0]` heat intensity and pulse frequency (`resting_hr_bpm / 60.0` Hz).
6. **Macrocycle Periodization & Intra-Workout Carb Rule (`periodization_builder.py`, `fueling_calculator.py`)**:
   - Generates multi-week (`12–27` weeks) `THE BLOCK` phases (`BASE_SPEED` → `RACE_SPECIFIC` → `TAPER`) with automatic `W4/W10/W16` retest pins and a 7-day `MON–SUN` structured interval prescription.
   - Dynamic `Fuel Rule`: `< 60m` → `0–30 g/h`; `60–90m` → `30–60 g/h`; `90–150m Z3+` → `60–75 g/h`; `> 150m Race-Spec` → `75–90 g/h` (dual-source glucose:fructose `1:0.8`), plus daily protein target `1.8–2.2 g/kg`.
7. **Habit ↔ HRV Correlation & Weekly Physiological Letter (`habit_correlation.py`, `weekly_letter_generator.py`)**:
   - Computes delta next-morning `rmssd_ms` on days where each habit (`HYDRATION`, `MAGNESIUM`, `MOBILITY`, `SLEEP_RITUAL`) was completed vs. missed.
   - Produces a structured, editorial French narrative letter (`greeting`, `bodyParagraphs`, `keyWin`, `nextWeekFocus`, `signatureMetrics`) grounded 100% in the athlete's real 7-day numbers.
8. **Knowledge Graph Builder (`brain_graph_builder.py`)**:
   - Emits force-directed `BrainNodeDto` (`WORKOUT`, `BIOMARKER_ALERT`, `HABIT`, `RACE_MILESTONE`, `NOTE`) and `BrainEdgeDto` (`IMPACTS`, `CORRELATES_WITH`, `PREPARES_FOR`) with causal weights.

---

## 5. SQLite Schema Extensions (`v2` Migrations — Non-Destructive `CREATE TABLE IF NOT EXISTS`)

Added alongside Phase 1 tables (`provider_connections`, `raw_workouts`, `raw_hrv_readings`, `fusion_preferences`, `fusion_overrides`):
- `athlete_profiles` (`athlete_id PRIMARY KEY`, `display_name`, `weight_kg`, `vo2max`, `ftp_watts`, `threshold_pace_sec_km`, `threshold_hr_bpm`, `swim_css_sec_100m`, `resting_hr_floor`, `max_hr_bpm`, `updated_at`)
- `sleep_and_environment_logs` (`id PRIMARY KEY`, `athlete_id`, `date`, `sleep_minutes`, `sleep_score`, `body_battery`, `temp_c`, `dew_point_c`, `wind_kmh`, `UNIQUE(athlete_id, date)`)
- `race_goals` (`id PRIMARY KEY`, `athlete_id`, `title`, `race_date`, `sport_focus`, `target_time_label`, `total_weeks`, `start_date`)
- `planned_sessions` (`id PRIMARY KEY`, `athlete_id`, `date`, `sport`, `title`, `duration_min`, `target_pace_label`, `zone_label`, `intervals_json`, `completed_steps_json`)
- `daily_habits` (`id PRIMARY KEY`, `athlete_id`, `habit_key`, `label`, `category`, `target_units`)
- `habit_checkins` (`athlete_id`, `date`, `habit_key`, `completed_units`, `PRIMARY KEY(athlete_id, date, habit_key)`)
- `nutrition_logs` (`athlete_id`, `date`, `kcal`, `protein_g`, `carbs_g`, `fat_g`, `hydration_glasses`, `PRIMARY KEY(athlete_id, date)`)
- `brain_notes` (`id PRIMARY KEY`, `athlete_id`, `date`, `title`, `content`, `tags_json`, `linked_entity_id`, `created_at`)

*(Cold-start UX Guarantee: On first boot or 1-click Demo Seed, a deterministic 42-day physiological history seeds multi-app overlaps, sleep/weather logs, an active 27-week Sub-5:00 70.3 Race Block at Week 7, structured Tuesday `6 × 1000m` threshold intervals, habits, nutrition, and brain notes so **every chart and 3D shader looks alive immediately on first render** while remaining 100% editable and recalculable!)*

---

## 6. REST API Surface (`services/physiological-engine`)

Preserves all 7 existing Phase 1 routes (`/health`, `/api/v1/readiness`, `/api/v1/twin/snapshot`, `POST/DELETE /api/v1/connections/{provider}...`, `PUT /api/v1/fusion/...`) and adds thin routers:
- `GET /api/v1/os/bootstrap` → `AthleteOsBootstrapDto` (complete hydrated OS payload or lazy per-domain snapshots, plus `POST /api/v1/os/seed-demo` for instant 42-day rich portfolio demo state).
- `GET /api/v1/analytics/pro` → `EnduranceAnalyticsDto` (PMC 90d, ACWR, Monotony/Strain, EF vs Dew Point, 6-axis Radar, Wind Rose, 7-day Weather Windows, Race Predictions, 3D Anatomical Load Map).
- `GET /api/v1/race-plan` & `PUT /api/v1/race-plan/zones` & `PATCH /api/v1/race-plan/sessions/{session_id}/steps` → `RacePlanSnapshotDto` (updates tested zones or checks off `✓ 1..N` LED interval steps).
- `GET /api/v1/lifestyle` & `POST /api/v1/lifestyle/habits/toggle` & `PUT /api/v1/lifestyle/nutrition` → `LifestyleSnapshotDto` (Fueling ring, Fuel Rule, Habit streaks, Polar Balance, `"Ta Semaine, en Une Lettre"`).
- `GET /api/v1/brain/graph` & `POST /api/v1/brain/notes` & `POST /api/v1/brain/query` → `AthleteBrainSnapshotDto`.

---

## 7. Frontend OS Module Map (`apps/web/src/modules/`)

Every file strictly `<= 120` lines, Atomic Design (`atoms/`, `molecules/`, `organisms/`) + `application/hooks/` + `infrastructure/adapters/`:
- `os-shell/`: `AthleteOsShell`, `FrostedNavRail`, `ThemeSwitcherPill`, `CinematicPreloader`, `MobileBottomDock`
- `digital-twin-3d/`: `twinGeometry.ts`, `twinProjection.ts`, `BioTwin3dCanvas`, `AnatomicalHotspotLegend`, `HeroReadinessBanner`
- `health-bento/`: `AdaptationHeroCard`, `SleepSevenNightsCard`, `StressBubbleCard`, `BodyBatteryGaugeCard`, `RacePredictorCard`, `HealthBentoPanel`
- `analytics-pro/`: `CalendarHeatmapCard`, `PmcDoseResponseCard`, `AcwrMonotonyCard`, `AthleteRadarCard`, `DewPointScatterCard`, `WindRoseCard`, `BestTrainingWindowsTable`, `AnalyticsProPanel`
- `workouts-led/`: `LedMetricDisplay` (atom), `IntervalStepCircles` (molecule), `TactileIntervalCard` (organism), `ZonesDistributionCard`, `LoadMixDonutCard`, `WorkoutsOsPanel`
- `race-plan/`: `MacrocycleBlockTimeline`, `WeeklyColumnsGrid`, `TestedZonesCard`, `RacePlanPanel`
- `lifestyle-fueling/`: `DailyFuelingRingCard`, `CarbFuelRuleCard`, `HabitsChecklistCard`, `LifeBalancePolarCard`, `WeeklyLetterCard`, `LifestylePanel`
- `athlete-brain/`: `ForceGraphCanvas`, `BrainMemoryList`, `BrainCoachPromptBar`, `AthleteBrainPanel`
- `xray-agents/`: `agentTrajectories.ts`, `DomLayerScanner.ts`, `AgentCursorSprite`, `BoundingBoxOverlay`, `AgentControlDock`, `AgentXRayOverlay`
- `connections/` & `fusion/` & `twin/`: existing Phase 1 modules upgraded to consume `--bt-*` theme CSS variables.
