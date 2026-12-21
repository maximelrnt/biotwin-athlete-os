# Multi-App Connections & Interactive Data Fusion — Design Specification

**Date:** 2026-11-25  
**Project:** BioTwin (`bio_athlete`)  
**Status:** Draft (pending Builder Check & User Approval)

---

## 1. Intent & Why

Athletes rarely rely on a single ecosystem: workouts may come from **Strava**, **Garmin**, **COROS**, or **Zwift**, while nocturnal recovery metrics (HRV rMSSD, resting HR, stress) come from **Garmin**, **Oura**, **WHOOP**, **Polar**, or **Apple Health**. Meanwhile, open OAuth APIs coexist with closed ecosystems where users export `.csv` files or share data links.

BioTwin needs a **scalable Connections & Data Fusion system** where the user:
1. Clicks any supported app in a **Connections** catalog and connects/imports its data via **API Token**, **Remote URL**, or **Direct CSV Upload** (plus an optional 1-click realistic sample sync for instant testing).
2. Accumulates immutable raw data from multiple apps into a scalable relational store without overwriting prior imports.
3. Configures **priority sources** (for workouts vs. nocturnal biomarkers) and uses an interactive **Fusion** tab to inspect overlapping records across apps, choose preferred readings or enriched merges, and watch BioTwin's unified dataset, nocturnal HRV, and **Banister Readiness Score** update immediately.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Scalable Connector Registry:** Support 8 providers out of the box (`STRAVA`, `GARMIN`, `APPLE_HEALTH`, `WHOOP`, `OURA`, `POLAR`, `COROS`, `ZWIFT`) through a uniform backend registry where adding a 9th provider requires registering metadata and a parser/client without modifying routers or the fusion engine.
- **Multi-Channel Ingestion:** Support 3 real ingestion channels (`API_TOKEN`, `REMOTE_URL`, `CSV_UPLOAD`) plus a clearly labeled `SAMPLE_SYNC` convenience mode on every provider for zero-credential testing and demos.
- **Scalable Relational Persistence:** Store connections, immutable raw records, priority orders, and per-overlap fusion overrides in an embedded **SQLite** database (`services/physiological-engine/data/biotwin.db`) behind a repository interface scoped by `athlete_id` (default `'default-athlete'`), indexed and ready to swap to PostgreSQL.
- **Idempotent Imports:** Deduplicate repeated imports from the *same* provider via deterministic `external_id` keys (`UNIQUE(athlete_id, provider, external_id)`).
- **Priority Sources & Interactive Fusion Engine:** Automatically group cross-provider overlaps (same night for HRV; same date, sport, and close duration for workouts), apply category priority order by default, and allow interactive per-conflict overrides (`PRIORITY_SOURCE`, `ENRICHED_MERGE`, `KEEP_SEPARATE` for workouts).
- **Live Physiological Recalculation:** Feed the fused unified workout stream through `BanisterTrimpCalculator` and daily aggregated TRIMP through `BanisterImpulseModel` so readiness reflects fused, non-duplicated training load.

### Non-Goals (Out of Scope for v1)
- Public HTTPS OAuth redirect callback hosting and multi-user authentication UI (`athlete_id` is plumbed end-to-end in DB/domain, defaulting to `'default-athlete'`).
- Binary `.fit` / `.tcx` file parsing in v1 (CSV, JSON/CSV URLs, and API tokens are supported first; `.fit` can be added as an ingestion parser later).
- Scheduled background polling daemons (sync occurs on user action).

### Anti-Goals
- **Destructive merges:** Raw imported records must never be mutated or deleted when fusion rules change; changing priority order must retroactively recompute the unified view cleanly.
- **Double-counting load:** Overlapping workouts recorded on both Garmin and Strava must not be summed twice into Banister fatigue unless the user explicitly marks them `KEEP_SEPARATE`.
- **Rule violations:** Zero files over 120 lines of code, zero multiple components/functions per file, zero TypeScript `any`, zero direct `fetch` inside React presentation components, zero business calculations inside FastAPI route handlers.

---

## 3. Constraints

1. **Architecture & Granularity (`.antigravityrules` / `AGENTS.md`):**
   - Strictly `<= 120` lines of code per file.
   - Single class, function, or React component per file.
   - Strict DDD separation: `domain/` (pure models, TRIMP, Banister, fusion logic), `application/` (use cases), `infrastructure/` (SQLite repositories, CSV/URL/API connectors), `interfaces/` (thin FastAPI routers); frontend `presentation/` (`atoms`, `molecules`, `organisms`) + `hooks/` + `adapters/`.
   - All frontend ↔ backend payloads typed in `packages/shared-types` (`@biotwin/shared-types`), with zero `any`.
2. **Security on Remote URL Ingestion (`Builder Call`):**
   - Server-side URL fetch must allow only `http://` and `https://`, resolve hostnames and reject loopback/private/link-local IP ranges (SSRF protection), enforce a `10s` timeout and `5 MB` max payload size.
3. **Traceability:**
   - Update `README.md` (`node scripts/readme/sync.mjs` + `PROGRESS` / `PROGRESS-LOG`) upon completing modifications.

---

## 4. Approaches Considered

1. **Approach 1 — Python `domain/` Fusion Engine + Local JSON Store:**
   - Simple file persistence (`biotwin_store.json`), zero SQL boilerplate, but lacks indexed queries, row-level idempotent upserts, and concurrent transaction safety as multi-year archives grow.
2. **Approach 2 (Selected) — Python `domain/` Fusion Engine + Indexed SQLite Repository (`athlete_id`-partitioned) + Pluggable Connector Registry:**
   - Uses Python's standard `sqlite3` with WAL mode, composite indexes, `UNIQUE` upsert semantics, and clean repository ports so scaling to PostgreSQL/TimescaleDB or multi-tenant auth only swaps the infrastructure repository. Chosen per user requirement for a **scalable** foundation.

---

## 5. Detailed Design

### 5.1 Provider Catalog & Supported Ingestion Channels *(User Decided + Builder Calls)*

Each provider descriptor defines its display metadata, supported data categories (`WORKOUTS`, `HRV`), and enabled ingestion tabs:

| `ProviderId` | Label | Categories | Enabled Channels | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `STRAVA` | Strava | `WORKOUTS` | `API_TOKEN`, `REMOTE_URL`, `CSV_UPLOAD`, `SAMPLE_SYNC` | Live Strava `/api/v3/athlete/activities` fetch if Bearer token supplied |
| `GARMIN` | Garmin Connect | `WORKOUTS`, `HRV` | `REMOTE_URL`, `CSV_UPLOAD`, `SAMPLE_SYNC` | Enterprise API closed to individuals → URL/CSV primary |
| `APPLE_HEALTH` | Apple Santé | `WORKOUTS`, `HRV` | `REMOTE_URL`, `CSV_UPLOAD`, `SAMPLE_SYNC` | CSV export / hosted link |
| `OURA` | Oura Ring | `HRV`, `WORKOUTS` | `API_TOKEN`, `REMOTE_URL`, `CSV_UPLOAD`, `SAMPLE_SYNC` | Live Oura v2 Personal Access Token support + URL/CSV |
| `WHOOP` | WHOOP | `HRV`, `WORKOUTS` | `API_TOKEN`, `REMOTE_URL`, `CSV_UPLOAD`, `SAMPLE_SYNC` | Token / URL / CSV |
| `POLAR` | Polar Flow | `WORKOUTS`, `HRV` | `API_TOKEN`, `REMOTE_URL`, `CSV_UPLOAD`, `SAMPLE_SYNC` | Token / URL / CSV |
| `COROS` | COROS | `WORKOUTS`, `HRV` | `REMOTE_URL`, `CSV_UPLOAD`, `SAMPLE_SYNC` | URL / CSV |
| `ZWIFT` | Zwift | `WORKOUTS` | `REMOTE_URL`, `CSV_UPLOAD`, `SAMPLE_SYNC` | Cycling/running indoor sessions |

*(Builder call: For `API_TOKEN` on WHOOP/Polar if no live public endpoint token is valid, return a clear 400 validation error explaining token check failed; for Strava and Oura, support real Bearer token HTTP calls mapped to raw records, while `SAMPLE_SYNC` works offline everywhere with realistic overlapping multi-day histories.)*

### 5.2 CSV & Remote URL Normalization Format *(Builder Call)*

Both `CSV_UPLOAD` (raw CSV string / file text) and `REMOTE_URL` (fetches CSV or JSON array of objects) pass through a unified normalizer that inspects row headers case-insensitively:
- **HRV row detection:** presence of `rmssd` / `rmssd_ms` / `hrv` / `hrv_ms`.
  - Mapped fields: `date` (`date` | `timestamp` | `timestamp_utc` | `day`, normalized to `YYYY-MM-DD` + ISO UTC), `rmssd_ms`, `sdnn_ms` (defaults to `round(rmssd_ms * 1.25, 1)` if absent in vendor CSV), `resting_hr_bpm` (`resting_hr` | `rhr` | `resting_heart_rate_bpm`, defaults to `52`), `stress_score` (`stress` | `stress_score`, defaults to `35`).
- **Workout row detection:** presence of `sport` / `type` / `activity_type` or `duration` / `duration_min` / `moving_time`.
  - Mapped fields: `date` (`YYYY-MM-DD`), `start_time_utc` (optional ISO timestamp if available), `sport` normalized to `'RUNNING' | 'CYCLING' | 'SWIMMING' | 'STRENGTH'`, `duration_min` (converts seconds if header is `moving_time` / `duration_sec`), `hr_avg` (optional), `hr_max` (optional), `intensity_zone` (`1..5`, inferred from `hr_avg` ratio if omitted), `title` / `notes`.
  - **TRIMP Calculation:** Computed in Python domain via `BanisterTrimpCalculator.calculate_trimp(duration_min, hr_avg, hr_rest=50, hr_max=190)` when `hr_avg` is available; otherwise estimated deterministically from `duration_min * zone_multiplier` (`[0.8, 1.2, 1.8, 2.5, 3.3]`).
- A single CSV or JSON payload can contain workouts, HRV rows, or both. Deterministic `external_id` is either the vendor's `id` column or a SHA-256 hash prefix of `(provider, date, type, duration/rmssd)`.

### 5.3 Relational Schema (`SQLite` in `data/biotwin.db`)

- `provider_connections`:
  - `athlete_id TEXT`, `provider TEXT`, `status TEXT`, `method TEXT`, `last_synced_at TEXT`, `AccountLabel TEXT`, `PRIMARY KEY (athlete_id, provider)`
- `raw_workouts`:
  - `id TEXT PRIMARY KEY`, `athlete_id TEXT`, `provider TEXT`, `external_id TEXT`, `date TEXT`, `start_time_utc TEXT`, `sport TEXT`, `duration_min REAL`, `hr_avg REAL`, `intensity_zone INTEGER`, `trimp_score REAL`, `title TEXT`, `ingested_at TEXT`, `UNIQUE(athlete_id, provider, external_id)`
  - Index: `idx_raw_workouts_athlete_date (athlete_id, date)`
- `raw_hrv_readings`:
  - `id TEXT PRIMARY KEY`, `athlete_id TEXT`, `provider TEXT`, `external_id TEXT`, `date TEXT`, `timestamp_utc TEXT`, `rmssd_ms REAL`, `sdnn_ms REAL`, `resting_hr_bpm REAL`, `stress_score REAL`, `ingested_at TEXT`, `UNIQUE(athlete_id, provider, external_id)`
  - Index: `idx_raw_hrv_athlete_date (athlete_id, date)`
- `fusion_preferences`:
  - `athlete_id TEXT PRIMARY KEY`, `hrv_priority_json TEXT`, `workout_priority_json TEXT`, `updated_at TEXT`
  - Default priority orders:
    - HRV: `["OURA", "WHOOP", "GARMIN", "POLAR", "APPLE_HEALTH", "COROS", "STRAVA", "ZWIFT"]`
    - Workouts: `["GARMIN", "COROS", "POLAR", "STRAVA", "ZWIFT", "APPLE_HEALTH", "WHOOP", "OURA"]`
- `fusion_overrides`:
  - `athlete_id TEXT`, `conflict_key TEXT`, `strategy TEXT`, `preferred_provider TEXT`, `updated_at TEXT`, `PRIMARY KEY (athlete_id, conflict_key)`

### 5.4 Overlap Detection & Interactive Fusion Rules (`domain/fusion/`)

1. **HRV Overlap Grouping:**
   - Group `raw_hrv_readings` by `(athlete_id, date)`.
   - Single record on a date → emitted directly as `UnifiedHrvDto` with `sources: [provider]`, `resolution: 'SINGLE_SOURCE'`.
   - `>= 2` providers on the same `date` → creates an `OverlapConflictDto` with deterministic `conflictKey = "hrv:{date}"`:
     - **`PRIORITY_SOURCE` (default):** selects the reading from `override.preferredProvider` if set and present, else the highest-ranked provider in `hrvPriorityOrder`.
     - **`ENRICHED_MERGE`:** averages `rmssd_ms`, `sdnn_ms`, `resting_hr_bpm`, and `stress_score` across participating providers (rounded to 1 decimal), listing all providers in `sources`.
2. **Workout Overlap Grouping:**
   - Group `raw_workouts` on the same `(athlete_id, date, sport)` into clusters where durations differ by `<= max(15.0, 0.25 * max_duration)`. Deterministic `conflictKey = "workout:{date}:{sport}:{cluster_index}"`.
   - Single record in cluster → emitted directly as `UnifiedWorkoutDto`.
   - `>= 2` providers in cluster → creates an `OverlapConflictDto`:
     - **`PRIORITY_SOURCE` (default):** keeps the workout from `override.preferredProvider` (or highest-ranked in `workoutPriorityOrder`), tagging `sources` with the winning provider and `suppressedSources` with the others (counted **once** in daily TRIMP).
     - **`ENRICHED_MERGE`:** starts from the highest-priority workout, fills any missing `hr_avg` or `title` from secondary workouts, averages `duration_min` and `trimp_score`, lists all contributing apps in `sources` (counted **once** in daily TRIMP).
     - **`KEEP_SEPARATE`:** emits each raw workout in the cluster as its own `UnifiedWorkoutDto` (for genuine two-a-day sessions of the same sport & duration), counting all of them in daily TRIMP.
3. **Banister Readiness Timeline:**
   - Across the chronological span from earliest workout date to latest date (minimum 14-day window ending on latest activity/today), sum unified `trimp_score` per calendar day (0.0 on rest days) and compute `BanisterImpulseModel().compute_daily_readiness(daily_trimps)`, plus 7-day rolling HRV baseline (`baselineRmssdMs`) vs. latest `rmssdMs`.

### 5.5 Shared DTOs (`packages/shared-types`) & REST API

All exchanges use `@biotwin/shared-types`:
- `GET /api/v1/twin/snapshot` → `UnifiedTwinSnapshotDto` (catalog + active connections + fusion preferences + active conflicts + unified HRV list + unified workouts + physiological summary: latest HRV, HRV baseline, daily readiness score, total active sources).
- `POST /api/v1/connections/{provider}/ingest` → `IngestConnectionRequestDto` (`method`: `'API_TOKEN' | 'REMOTE_URL' | 'CSV_UPLOAD' | 'SAMPLE_SYNC'`, `apiToken?`, `remoteUrl?`, `csvContent?`, `accountLabel?`) → returns updated `UnifiedTwinSnapshotDto` + ingestion stats (`importedWorkouts`, `importedHrv`).
- `DELETE /api/v1/connections/{provider}` → disconnects provider & deletes its raw records for `athlete_id` → returns updated `UnifiedTwinSnapshotDto`.
- `PUT /api/v1/fusion/preferences` → `UpdateFusionPreferencesDto` (`hrvPriorityOrder`, `workoutPriorityOrder`) → returns updated `UnifiedTwinSnapshotDto`.
- `PUT /api/v1/fusion/overrides` → `SetFusionOverrideDto` (`conflictKey`, `strategy`, `preferredProvider?`) → returns updated `UnifiedTwinSnapshotDto`.

*(Returning `UnifiedTwinSnapshotDto` from mutations eliminates extra round-trips and keeps frontend state instantaneously consistent.)*

### 5.6 Frontend Presentation (`apps/web`)

Single-page reactive workspace on `/` with 3 tabs and top KPI summary banner:
1. **Top KPI Strip:** Nocturnal HRV (`HrvValueDisplay`), Banister Readiness Score card, Active Connected Sources counter, Total Unified Workouts & TRIMP load.
2. **Tab 1 — Vue Unifiée (`Dashboard`) :** Unified chronological feed of fused workouts (with sport, duration, TRIMP, source badges e.g. `Garmin` or `Garmin + Strava [Fusionné]`) and nocturnal HRV readings.
3. **Tab 2 — Connexions (`Catalogue Apps`) :** Grid of the 8 app cards showing connection status & record count. Clicking an app opens a focused connection modal/panel with tabs for that app's supported modes (**Lien URL**, **Fichier CSV** file picker, **Token API** where applicable, plus a **Données d'exemple** quick-fill action) and a disconnect button if already linked.
4. **Tab 3 — Atelier de Fusion (`Priorités & Conflits`) :**
   - **Priority Order Controls:** Move providers up/down separately for **Biomarqueurs (VFC / FC repos)** and **Séances (Charge TRIMP)**.
   - **Interactive Conflict Cards:** Lists every multi-app overlap detected (side-by-side values from e.g. Garmin vs. Strava or Garmin vs. Oura) with 1-click strategy buttons: *Source prioritaire* (or pick specific app), *Fusionner les relevés*, or *Garder séparés* (workouts), immediately updating the KPI banner above.

---

## 6. Left to the Builder

- Exact decomposition of files across `packages/shared-types`, `services/physiological-engine`, and `apps/web` to stay comfortably below the 120-line-per-file rule (targeting 40–90 lines per file).
- Realistic sample physiological datasets for each of the 8 providers, crafted so connecting e.g. Garmin + Strava + Oura produces immediate, realistic workout & HRV overlaps over the past 7 days to showcase the Fusion tab.
- Visual polish within BioTwin's existing dark slate Tailwind palette (`slate-950` / `slate-900`, emerald/amber/sky accents).
