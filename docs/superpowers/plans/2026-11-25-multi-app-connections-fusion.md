# Multi-App Connections & Interactive Data Fusion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a scalable multi-provider Connections catalog (API Token, Remote URL, Direct CSV Upload, and 1-click Sample Sync) backed by an indexed SQLite store and an interactive Fusion Workshop with priority sources and live Banister Readiness / HRV recalculation.

**Architecture:** `services/physiological-engine` implements a pluggable connector & normalization pipeline persisting immutable raw workouts and HRV readings per `(athlete_id, provider, external_id)` in SQLite (`WAL` mode) behind a repository port, while pure `domain/fusion/` formulas group cross-app overlaps, apply category priority orders and per-conflict overrides, and recompute TRIMP + Banister readiness. `apps/web` exposes a 3-tab reactive workspace (**Vue Unifiée**, **Connexions**, **Atelier de Fusion**) strictly typed via `@biotwin/shared-types` and wired through a dedicated adapter and React hook.

**Tech Stack:** TypeScript 5 (`strict: true`), Next.js 14 (App Router), React 18, Tailwind CSS 3, Python 3.12+, FastAPI, Pydantic v2, NumPy, SQLite3 (`stdlib`), Pytest + HTTPX.

**Spec:** `docs/superpowers/specs/2026-11-25-multi-app-connections-fusion-design.md`

## Global Constraints

- Maximum `120` lines of code per file across the entire repository (`.antigravityrules`).
- Single React component, use-case function, or formula function per implementation file (`.antigravityrules`).
- Zero TypeScript `any`; every frontend ↔ backend payload uses DTOs exported from `packages/shared-types` (`@biotwin/shared-types`).
- FastAPI route handlers perform zero calculations directly and delegate to `application/` and `domain/`.
- React presentation components (`atoms/`, `molecules/`, `organisms/`) make zero network calls directly and consume data/actions via `hooks/` and `adapters/`.
- Remote URL ingestion allows only `http://` and `https://`, resolves DNS via `socket.getaddrinfo`, rejects loopback/private/link-local/multicast/reserved IPs (SSRF guard), and enforces a `10s` timeout and `5 MB` payload ceiling.
- Raw provider records are immutable with `UNIQUE(athlete_id, provider, external_id)` upserts; changing fusion priorities or overrides retroactively recomputes unified outputs without mutating raw tables.
- Synchronize `README.md` via `node scripts/readme/sync.mjs` and update `PROGRESS` / `PROGRESS-LOG` after codebase changes (`AGENTS.md`).

## Review Focus

1. **European/vendor CSV quirks (UTF-8 BOM `\ufeff`, `;` delimiter, mixed-case headers, `moving_time` in seconds):** Normalizer must strip BOM, auto-detect `;` vs `,`, and convert `moving_time` / `duration_sec` from seconds to minutes rather than treating `3600` seconds as `3600` minutes (pinned in Task 4).
2. **SSRF & oversized URL responses (`http://127.0.0.1`, `http://localhost`, `file://`, or `> 5 MB` stream):** Remote URL fetcher must reject disallowed schemes, private/loopback resolved IPs, and payloads exceeding `5_242_880` bytes before loading unbounded data into memory (pinned in Task 5).
3. **Stale `preferred_provider` override after disconnecting that provider:** If an override pins `preferred_provider="STRAVA"` on a conflict and Strava is later disconnected, fusion must gracefully fall back to the remaining provider(s) without crashing or dropping the remaining record (pinned in Task 2).
4. **Idempotent re-import of identical CSV or sample data:** Re-ingesting the same CSV or clicking Sample Sync twice for the same provider must upsert in place via `UNIQUE(athlete_id, provider, external_id)` without duplicating workouts or doubling Banister fatigue (pinned in Task 3).
5. **Cold-start empty database (`0` connections, `0` workouts, `0` HRV readings):** Snapshot API and `HrvValueDisplay` must return `latestHrv: null`, `baselineRmssdMs: null`, `readinessScore: 0.0` and render an empty-state placeholder without `ZeroDivisionError` or `NaN%` (pinned in Task 2 & Task 6).

---

### Task 1: Shared TypeScript DTO Contracts & Test Environment Setup

**Files:**
- Modify: `.gitignore`
- Modify: `services/physiological-engine/pyproject.toml`
- Create: `packages/shared-types/src/connections/provider.dto.ts`
- Create: `packages/shared-types/src/connections/ingestion.dto.ts`
- Create: `packages/shared-types/src/fusion/fusion-strategy.dto.ts`
- Create: `packages/shared-types/src/fusion/conflict.dto.ts`
- Create: `packages/shared-types/src/twin/unified-twin.dto.ts`
- Modify: `packages/shared-types/src/index.ts`

**Interfaces:**
- Consumes: `SportType` from `packages/shared-types/src/training/workout.dto.ts`
- Produces:
  - `ProviderId = 'STRAVA' | 'GARMIN' | 'APPLE_HEALTH' | 'WHOOP' | 'OURA' | 'POLAR' | 'COROS' | 'ZWIFT'`
  - `DataCategory = 'WORKOUTS' | 'HRV'`
  - `IngestionMethod = 'API_TOKEN' | 'REMOTE_URL' | 'CSV_UPLOAD' | 'SAMPLE_SYNC'`
  - `FusionStrategy = 'PRIORITY_SOURCE' | 'ENRICHED_MERGE' | 'KEEP_SEPARATE'`
  - `ProviderDescriptorDto`, `ProviderConnectionDto`, `IngestConnectionRequestDto`, `IngestionStatsDto`
  - `FusionPreferencesDto`, `UpdateFusionPreferencesDto`, `SetFusionOverrideDto`
  - `RawWorkoutCandidateDto`, `RawHrvCandidateDto`, `OverlapConflictDto`
  - `UnifiedWorkoutDto`, `UnifiedHrvDto`, `TwinSummaryKpisDto`, `UnifiedTwinSnapshotDto`, `MutationSnapshotResponseDto`

- [ ] **Step 1: Ignore SQLite & local virtualenv artifacts in `.gitignore` and add `pytest` + `httpx` dev dependencies in `services/physiological-engine/pyproject.toml`**

Add `*.db`, `*.db-wal`, `*.db-shm`, `services/physiological-engine/data/` to `.gitignore`. Add `[project.optional-dependencies] dev = ["pytest>=8.0.0", "httpx>=0.27.0"]` and `[tool.pytest.ini_options] pythonpath = ["."]` to `services/physiological-engine/pyproject.toml`. Install Python test dependencies in `services/physiological-engine/.venv` (or `.venv` via Python / `uv`) and ensure workspace JS dependencies are linked (`corepack pnpm install` if running outside Docker).

- [ ] **Step 2: Create provider, ingestion, fusion, conflict, and unified twin DTO files in `packages/shared-types/src/`**

Define exact TypeScript interfaces (camelCase JSON fields) matching Section 5.1–5.5 of the spec:
- `ProviderDescriptorDto`: `{ id: ProviderId; label: string; tagline: string; categories: DataCategory[]; enabledMethods: IngestionMethod[]; accentHex: string }`
- `ProviderConnectionDto`: `{ provider: ProviderId; connected: boolean; method: IngestionMethod | null; lastSyncedAt: string | null; accountLabel: string | null; workoutCount: number; hrvCount: number }`
- `IngestConnectionRequestDto`: `{ method: IngestionMethod; apiToken?: string; remoteUrl?: string; csvContent?: string; accountLabel?: string }`
- `IngestionStatsDto`: `{ provider: ProviderId; importedWorkouts: number; importedHrv: number }`
- `FusionPreferencesDto`: `{ hrvPriorityOrder: ProviderId[]; workoutPriorityOrder: ProviderId[] }`
- `SetFusionOverrideDto`: `{ conflictKey: string; strategy: FusionStrategy; preferredProvider?: ProviderId | null }`
- `RawWorkoutCandidateDto`: `{ provider: ProviderId; externalId: string; date: string; sport: SportType; durationMin: number; hrAvg: number | null; intensityZone: 1 | 2 | 3 | 4 | 5; trimpScore: number; title: string }`
- `RawHrvCandidateDto`: `{ provider: ProviderId; externalId: string; date: string; rmssdMs: number; sdnnMs: number; restingHrBpm: number; stressScore: number }`
- `OverlapConflictDto`: `{ conflictKey: string; category: DataCategory; date: string; sport: SportType | null; selectedStrategy: FusionStrategy; preferredProvider: ProviderId | null; effectiveWinner: ProviderId | null; workoutCandidates: RawWorkoutCandidateDto[]; hrvCandidates: RawHrvCandidateDto[] }`
- `UnifiedWorkoutDto`: `{ id: string; conflictKey: string | null; date: string; sport: SportType; durationMin: number; hrAvg: number | null; intensityZone: 1 | 2 | 3 | 4 | 5; trimpScore: number; title: string; sources: ProviderId[]; suppressedSources: ProviderId[]; resolution: 'SINGLE_SOURCE' | FusionStrategy }`
- `UnifiedHrvDto`: `{ date: string; conflictKey: string | null; rmssdMs: number; sdnnMs: number; restingHrBpm: number; stressScore: number; sources: ProviderId[]; resolution: 'SINGLE_SOURCE' | 'PRIORITY_SOURCE' | 'ENRICHED_MERGE' }`
- `TwinSummaryKpisDto`: `{ latestRmssdMs: number | null; baselineRmssdMs: number | null; latestRestingHrBpm: number | null; readinessScore: number; activeSourcesCount: number; unifiedWorkoutsCount: number; totalTrimpScore: number; unresolvedConflictsCount: number }`
- `UnifiedTwinSnapshotDto`: `{ catalog: ProviderDescriptorDto[]; connections: ProviderConnectionDto[]; preferences: FusionPreferencesDto; conflicts: OverlapConflictDto[]; unifiedWorkouts: UnifiedWorkoutDto[]; unifiedHrv: UnifiedHrvDto[]; summary: TwinSummaryKpisDto }`
- `MutationSnapshotResponseDto`: `{ snapshot: UnifiedTwinSnapshotDto; stats?: IngestionStatsDto }`
Re-export all modules in `packages/shared-types/src/index.ts`.

- [ ] **Step 3: Verify TypeScript compilation across `packages/shared-types` and `apps/web`, and verify `pytest` executes**

Run: `corepack pnpm --filter web exec tsc --noEmit` and `pytest` inside `services/physiological-engine`
Expected: `tsc` exits `0` with zero errors; `pytest` exits `0` or `5` (no tests collected yet).

- [ ] **Step 4: Commit**

```bash
git add .gitignore services/physiological-engine/pyproject.toml packages/shared-types/
git commit -m "feat(shared-types): add multi-app connection and interactive fusion DTOs"
```

---

### Task 2: Python Domain Layer — Overlap Clustering, Priority/Merge Fusion & Readiness Summary

**Files:**
- Create: `services/physiological-engine/src/domain/connectors/provider_catalog.py`
- Create: `services/physiological-engine/src/domain/fusion/models/raw_records.py`
- Create: `services/physiological-engine/src/domain/fusion/models/unified_records.py`
- Create: `services/physiological-engine/src/domain/fusion/formulas/hrv_fusion.py`
- Create: `services/physiological-engine/src/domain/fusion/formulas/workout_clustering.py`
- Create: `services/physiological-engine/src/domain/fusion/formulas/workout_fusion.py`
- Create: `services/physiological-engine/src/domain/fusion/formulas/twin_readiness_summary.py`
- Test: `services/physiological-engine/tests/domain/test_fusion_engine.py`

**Interfaces:**
- Consumes: `BanisterImpulseModel` (`src/domain/performance_banister/models/impulse_response.py`)
- Produces:
  - `PROVIDER_CATALOG: tuple[ProviderDescriptor, ...]`, `DEFAULT_HRV_PRIORITY: list[str]`, `DEFAULT_WORKOUT_PRIORITY: list[str]`
  - `RawWorkoutRecord`, `RawHrvRecord`, `FusionOverride`, `OverlapConflict`, `UnifiedWorkout`, `UnifiedHrv`, `TwinSummary`
  - `fuse_hrv_readings(records: list[RawHrvRecord], priority_order: list[str], overrides: dict[str, FusionOverride]) -> tuple[list[UnifiedHrv], list[OverlapConflict]]`
  - `cluster_overlapping_workouts(records: list[RawWorkoutRecord]) -> list[list[RawWorkoutRecord]]`
  - `fuse_workout_clusters(clusters: list[list[RawWorkoutRecord]], priority_order: list[str], overrides: dict[str, FusionOverride]) -> tuple[list[UnifiedWorkout], list[OverlapConflict]]`
  - `compute_twin_summary(workouts: list[UnifiedWorkout], hrv_list: list[UnifiedHrv], active_sources_count: int, conflicts_count: int) -> TwinSummary`

- [ ] **Step 1: Write failing domain unit tests in `services/physiological-engine/tests/domain/test_fusion_engine.py`**

```python
def test_hrv_priority_and_enriched_merge():
    raw = [
        RawHrvRecord("GARMIN", "g1", "2026-11-24", "2026-11-24T06:00:00Z", 62.0, 78.0, 51.0, 32.0),
        RawHrvRecord("OURA", "o1", "2026-11-24", "2026-11-24T06:30:00Z", 70.0, 86.0, 49.0, 24.0),
    ]
    unified, conflicts = fuse_hrv_readings(raw, ["OURA", "GARMIN"], {})
    assert len(conflicts) == 1
    assert conflicts[0].conflict_key == "hrv:2026-11-24"
    assert unified[0].rmssd_ms == 70.0
    assert unified[0].sources == ("OURA",)

    merged, _ = fuse_hrv_readings(raw, ["OURA", "GARMIN"], {"hrv:2026-11-24": FusionOverride("hrv:2026-11-24", "ENRICHED_MERGE", None)})
    assert merged[0].rmssd_ms == 66.0
    assert set(merged[0].sources) == {"OURA", "GARMIN"}

def test_workout_overlap_prevents_double_trimp_unless_keep_separate():
    raw = [
        RawWorkoutRecord("GARMIN", "gw1", "2026-11-24", "RUNNING", 50.0, 152.0, 3, 92.0, "Course matin"),
        RawWorkoutRecord("STRAVA", "sw1", "2026-11-24", "RUNNING", 52.0, None, 3, 88.0, "Morning Run"),
    ]
    clusters = cluster_overlapping_workouts(raw)
    assert len(clusters) == 1
    unified_prio, conflicts = fuse_workout_clusters(clusters, ["GARMIN", "STRAVA"], {})
    assert len(unified_prio) == 1
    assert unified_prio[0].trimp_score == 92.0
    assert unified_prio[0].suppressed_sources == ("STRAVA",)

    key = conflicts[0].conflict_key
    unified_sep, _ = fuse_workout_clusters(clusters, ["GARMIN", "STRAVA"], {key: FusionOverride(key, "KEEP_SEPARATE", None)})
    assert len(unified_sep) == 2

def test_stale_preferred_provider_falls_back_gracefully():
    raw = [RawHrvRecord("GARMIN", "g1", "2026-11-24", "2026-11-24T06:00:00Z", 64.0, 80.0, 50.0, 30.0)]
    unified, conflicts = fuse_hrv_readings(raw, ["OURA", "GARMIN"], {"hrv:2026-11-24": FusionOverride("hrv:2026-11-24", "PRIORITY_SOURCE", "STRAVA")})
    assert len(unified) == 1
    assert unified[0].rmssd_ms == 64.0
    assert conflicts == []

def test_empty_state_summary_handles_zero_records():
    summary = compute_twin_summary([], [], active_sources_count=0, conflicts_count=0)
    assert summary.latest_rmssd_ms is None
    assert summary.baseline_rmssd_ms is None
    assert summary.readiness_score == 0.0
```

- [ ] **Step 2: Run `pytest` to verify the new tests fail**

Run: `pytest tests/domain/test_fusion_engine.py -v`
Expected: FAIL with `ModuleNotFoundError`.

- [ ] **Step 3: Implement `provider_catalog.py`, domain dataclasses, and the 4 pure fusion/summary formula files**

- `provider_catalog.py`: Define the 8 `ProviderDescriptor` entries (`STRAVA`, `GARMIN`, `APPLE_HEALTH`, `WHOOP`, `OURA`, `POLAR`, `COROS`, `ZWIFT`) with enabled methods matching Spec §5.1, plus `DEFAULT_HRV_PRIORITY` and `DEFAULT_WORKOUT_PRIORITY`.
- `workout_clustering.py`: Sort workouts on the same `(date, sport)` by `duration_min`; group into a cluster when `abs(d_a - d_b) <= max(15.0, 0.25 * max(d_a, d_b))` (comparing against cluster anchor).
- `workout_fusion.py`: Emit `conflict_key = f"workout:{date}:{sport}:{idx}"` when cluster has `>= 2` distinct providers. For `ENRICHED_MERGE`, take highest-priority record's `sport`/`intensity_zone`/`title`, fill missing `hr_avg` from secondary candidates, average `duration_min` and `trimp_score` rounded to 1 decimal, list all distinct providers in `sources`. If `override.preferred_provider` is not among cluster providers, fall back to `priority_order`.
- `twin_readiness_summary.py`: Build dense daily TRIMP array from `min_date` to `max_date` (padded on the left to at least 14 days with `0.0` rest days if span `< 14` days) and invoke `BanisterImpulseModel().compute_daily_readiness(daily_trimps)`. Compute `baseline_rmssd_ms` as mean of up to last 7 unified HRV readings rounded to 1 decimal (`None` if empty). Keep every file `<= 120` lines.

- [ ] **Step 4: Run `pytest` to verify all domain tests pass**

Run: `pytest tests/domain/test_fusion_engine.py -v`
Expected: PASS (4 passed).

- [ ] **Step 5: Commit**

```bash
git add services/physiological-engine/src/domain/ services/physiological-engine/tests/domain/
git commit -m "feat(domain): add provider catalog, overlap fusion engine and twin summary"
```

---

### Task 3: Scalable SQLite Repository Layer (`athlete_id`-Scoped, WAL, Idempotent Upserts)

**Files:**
- Create: `services/physiological-engine/src/domain/fusion/ports/biotwin_repository.py`
- Create: `services/physiological-engine/src/infrastructure/persistence/sqlite/schema.py`
- Create: `services/physiological-engine/src/infrastructure/persistence/sqlite/sqlite_biotwin_repository.py`
- Test: `services/physiological-engine/tests/infrastructure/test_sqlite_repository.py`

**Interfaces:**
- Consumes: `RawWorkoutRecord`, `RawHrvRecord`, `FusionOverride`, `DEFAULT_HRV_PRIORITY`, `DEFAULT_WORKOUT_PRIORITY`
- Produces:
  - `BioTwinRepository` (`Protocol`) & `SqliteBioTwinRepository(db_path: Path)`:
    - `upsert_connection(athlete_id: str, provider: str, method: str, account_label: str | None) -> None`
    - `upsert_raw_workouts(athlete_id: str, records: list[RawWorkoutRecord]) -> int`
    - `upsert_raw_hrv(athlete_id: str, records: list[RawHrvRecord]) -> int`
    - `delete_provider_data(athlete_id: str, provider: str) -> None`
    - `list_connections(athlete_id: str) -> list[dict[str, object]]`
    - `list_raw_workouts(athlete_id: str) -> list[RawWorkoutRecord]`
    - `list_raw_hrv(athlete_id: str) -> list[RawHrvRecord]`
    - `get_preferences(athlete_id: str) -> tuple[list[str], list[str]]`
    - `save_preferences(athlete_id: str, hrv_order: list[str], workout_order: list[str]) -> None`
    - `get_overrides(athlete_id: str) -> dict[str, FusionOverride]`
    - `save_override(athlete_id: str, override: FusionOverride) -> None`

- [ ] **Step 1: Write failing repository tests in `services/physiological-engine/tests/infrastructure/test_sqlite_repository.py`**

```python
def test_idempotent_upsert_and_provider_disconnect(tmp_path):
    repo = SqliteBioTwinRepository(tmp_path / "test.db")
    workout = RawWorkoutRecord("GARMIN", "ext-1", "2026-11-24", "RUNNING", 45.0, 150.0, 3, 81.0, "Footing")
    repo.upsert_connection("ath-1", "GARMIN", "CSV_UPLOAD", "Garmin CSV")
    repo.upsert_raw_workouts("ath-1", [workout])
    repo.upsert_raw_workouts("ath-1", [workout])  # duplicate re-import
    assert len(repo.list_raw_workouts("ath-1")) == 1

    repo.delete_provider_data("ath-1", "GARMIN")
    assert repo.list_raw_workouts("ath-1") == []
    assert repo.list_connections("ath-1") == []

def test_athlete_partition_isolation_and_preferences(tmp_path):
    repo = SqliteBioTwinRepository(tmp_path / "test.db")
    hrv = RawHrvRecord("OURA", "h-1", "2026-11-24", "2026-11-24T06:00:00Z", 71.0, 88.0, 48.0, 22.0)
    repo.upsert_raw_hrv("ath-1", [hrv])
    assert len(repo.list_raw_hrv("ath-2")) == 0
    repo.save_preferences("ath-1", ["GARMIN", "OURA"], ["STRAVA", "GARMIN"])
    assert repo.get_preferences("ath-1") == (["GARMIN", "OURA"], ["STRAVA", "GARMIN"])
```

- [ ] **Step 2: Run `pytest` to verify failure**

Run: `pytest tests/infrastructure/test_sqlite_repository.py -v`
Expected: FAIL with `ModuleNotFoundError`.

- [ ] **Step 3: Implement `biotwin_repository.py`, `schema.py`, and `sqlite_biotwin_repository.py`**

Create parent directory automatically on init, enable `PRAGMA journal_mode=WAL;`, create the 5 tables and `(athlete_id, date)` indexes from Spec §5.3 in `schema.py`, and use `INSERT INTO ... ON CONFLICT(athlete_id, provider, external_id) DO UPDATE SET ...` for idempotent upserts. Keep each file `<= 120` lines.

- [ ] **Step 4: Run `pytest` to verify repository tests pass**

Run: `pytest tests/infrastructure/test_sqlite_repository.py -v`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add services/physiological-engine/src/domain/fusion/ports/ services/physiological-engine/src/infrastructure/persistence/ services/physiological-engine/tests/infrastructure/test_sqlite_repository.py
git commit -m "feat(persistence): add athlete-partitioned SQLite repository with idempotent upserts"
```

---

### Task 4: Tabular CSV/JSON Normalizer, TRIMP Estimator & Sample Multi-App Datasets

**Files:**
- Create: `services/physiological-engine/src/infrastructure/connectors/normalizers/trimp_estimator.py`
- Create: `services/physiological-engine/src/infrastructure/connectors/normalizers/payload_normalizer.py`
- Create: `services/physiological-engine/src/infrastructure/connectors/sample/sample_datasets.py`
- Test: `services/physiological-engine/tests/infrastructure/test_payload_normalizer.py`

**Interfaces:**
- Consumes: `BanisterTrimpCalculator` (`src/domain/cardiovascular/formulas/banister_trimp.py`), `RawWorkoutRecord`, `RawHrvRecord`
- Produces:
  - `compute_workout_trimp(duration_min: float, hr_avg: float | None, intensity_zone: int) -> float`
  - `normalize_tabular_records(provider: str, raw_text: str) -> tuple[list[RawWorkoutRecord], list[RawHrvRecord]]`
  - `generate_sample_dataset(provider: str) -> tuple[list[RawWorkoutRecord], list[RawHrvRecord]]`

- [ ] **Step 1: Write failing normalizer and sample-dataset tests in `services/physiological-engine/tests/infrastructure/test_payload_normalizer.py`**

```python
def test_csv_with_utf8_bom_semicolons_and_moving_time_seconds():
    csv_text = "\ufeffdate;activity_type;moving_time;average_heartrate;name\n2026-11-23;Run;3000;155;Sortie Seuil\n"
    workouts, hrv = normalize_tabular_records("STRAVA", csv_text)
    assert hrv == []
    assert len(workouts) == 1
    assert workouts[0].sport == "RUNNING"
    assert workouts[0].duration_min == 50.0
    assert workouts[0].trimp_score > 70.0

def test_mixed_csv_extracts_both_hrv_and_workouts():
    csv_text = "date,rmssd_ms,resting_hr,sport,duration_min\n2026-11-24,68,49,,\n2026-11-24,,,Cycling,90\n"
    workouts, hrv = normalize_tabular_records("GARMIN", csv_text)
    assert len(hrv) == 1 and hrv[0].rmssd_ms == 68.0
    assert len(workouts) == 1 and workouts[0].sport == "CYCLING"

def test_sample_datasets_cover_all_8_providers_and_produce_overlaps():
    g_w, g_h = generate_sample_dataset("GARMIN")
    s_w, _ = generate_sample_dataset("STRAVA")
    _, o_h = generate_sample_dataset("OURA")
    assert len(g_w) >= 3 and len(g_h) >= 5
    assert {(w.date, w.sport) for w in g_w} & {(w.date, w.sport) for w in s_w}
    assert {h.date for h in g_h} & {h.date for h in o_h}
```

- [ ] **Step 2: Run `pytest` to verify failure**

Run: `pytest tests/infrastructure/test_payload_normalizer.py -v`
Expected: FAIL with `ModuleNotFoundError`.

- [ ] **Step 3: Implement `trimp_estimator.py`, `payload_normalizer.py`, and `sample_datasets.py`**

- Strip `\ufeff` (`lstrip("\ufeff")`). If stripped payload starts with `[` or `{`, parse JSON (`list` or `{"data": [...]}`); else detect CSV delimiter (`;` if `;` count > `,` count on header line, else `,`) via `csv.DictReader`.
- Normalize sport strings (`run`/`course`/`trail` -> `RUNNING`, `ride`/`bike`/`cycling`/`vélo`/`virtualride` -> `CYCLING`, `swim`/`natation` -> `SWIMMING`, else `STRENGTH`). Convert `moving_time` / `duration_sec` by `/ 60.0`. Compute deterministic `external_id` via `hashlib.sha256` prefix (`16` hex chars) when `id` column is absent.
- Craft `sample_datasets.py` for all 8 providers over fixed recent dates (`2026-11-19`..`2026-11-25`) so connecting Garmin + Strava creates workout overlaps and Garmin + Oura / WHOOP creates nocturnal HRV overlaps, while Zwift/COROS/Polar/Apple Health add complementary workouts and HRV entries.

- [ ] **Step 4: Run `pytest` to verify tests pass**

Run: `pytest tests/infrastructure/test_payload_normalizer.py -v`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add services/physiological-engine/src/infrastructure/connectors/ services/physiological-engine/tests/infrastructure/test_payload_normalizer.py
git commit -m "feat(connectors): add CSV/JSON normalizer, TRIMP estimator and 8-app sample datasets"
```

---

### Task 5: SSRF-Safe URL Fetcher, Live API Adapter, Application Use Cases & FastAPI Endpoints

**Files:**
- Create: `services/physiological-engine/src/infrastructure/connectors/http/safe_url_fetcher.py`
- Create: `services/physiological-engine/src/infrastructure/connectors/http/live_api_fetcher.py`
- Create: `services/physiological-engine/src/application/twin/build_twin_snapshot.py`
- Create: `services/physiological-engine/src/application/connections/ingest_provider_data.py`
- Create: `services/physiological-engine/src/application/connections/disconnect_provider.py`
- Create: `services/physiological-engine/src/application/fusion/save_fusion_preferences.py`
- Create: `services/physiological-engine/src/application/fusion/save_fusion_override.py`
- Create: `services/physiological-engine/src/interfaces/api/rest/v1/schemas/twin_requests.py`
- Create: `services/physiological-engine/src/interfaces/api/rest/v1/routers/twin_router.py`
- Modify: `services/physiological-engine/src/interfaces/api/rest/v1/main.py`
- Modify: `scripts/readme/scanFastApiRoutes.mjs`
- Test: `services/physiological-engine/tests/interfaces/test_twin_api.py`

**Interfaces:**
- Consumes: `SqliteBioTwinRepository`, `normalize_tabular_records`, `generate_sample_dataset`, domain fusion & summary functions
- Produces REST endpoints (camelCase JSON matching `@biotwin/shared-types`):
  - `GET /api/v1/twin/snapshot` -> `UnifiedTwinSnapshotDto`
  - `POST /api/v1/connections/{provider}/ingest` -> `MutationSnapshotResponseDto`
  - `DELETE /api/v1/connections/{provider}` -> `MutationSnapshotResponseDto`
  - `PUT /api/v1/fusion/preferences` -> `MutationSnapshotResponseDto`
  - `PUT /api/v1/fusion/overrides` -> `MutationSnapshotResponseDto`

- [ ] **Step 1: Write failing API & SSRF integration tests in `services/physiological-engine/tests/interfaces/test_twin_api.py`**

```python
def test_ssrf_blocks_loopback_and_disallowed_schemes():
    with pytest.raises(ValueError, match="blocked|scheme"):
        fetch_safe_remote_payload("http://127.0.0.1:8000/health")
    with pytest.raises(ValueError, match="scheme"):
        fetch_safe_remote_payload("file:///etc/passwd")

def test_end_to_end_ingest_conflict_override_and_disconnect(tmp_path, monkeypatch):
    monkeypatch.setenv("BIOTWIN_DB_PATH", str(tmp_path / "e2e.db"))
    client = TestClient(app)

    empty = client.get("/api/v1/twin/snapshot").json()
    assert len(empty["catalog"]) == 8
    assert empty["summary"]["activeSourcesCount"] == 0

    r1 = client.post("/api/v1/connections/GARMIN/ingest", json={"method": "SAMPLE_SYNC"}).json()
    assert r1["stats"]["importedWorkouts"] >= 3
    r2 = client.post("/api/v1/connections/STRAVA/ingest", json={"method": "SAMPLE_SYNC"}).json()
    conflicts = r2["snapshot"]["conflicts"]
    assert len(conflicts) >= 1

    ckey = conflicts[0]["conflictKey"]
    r3 = client.put("/api/v1/fusion/overrides", json={"conflictKey": ckey, "strategy": "KEEP_SEPARATE"}).json()
    assert len(r3["snapshot"]["unifiedWorkouts"]) > len(r2["snapshot"]["unifiedWorkouts"])

    csv_payload = "date,rmssd_ms,resting_hr\n2026-11-25,74,47\n"
    r4 = client.post("/api/v1/connections/APPLE_HEALTH/ingest", json={"method": "CSV_UPLOAD", "csvContent": csv_payload}).json()
    assert r4["stats"]["importedHrv"] == 1

    r5 = client.delete("/api/v1/connections/STRAVA").json()
    assert all(c["provider"] != "STRAVA" or not c["connected"] for c in r5["snapshot"]["connections"])
```

- [ ] **Step 2: Run `pytest` to verify failure**

Run: `pytest tests/interfaces/test_twin_api.py -v`
Expected: FAIL with `ModuleNotFoundError` / `404`.

- [ ] **Step 3: Implement SSRF-safe fetcher, live API adapter, use-case files, FastAPI router, and multiline route scanner support**

- `safe_url_fetcher.py`: Parse via `urllib.parse.urlparse`, require `scheme in ("http", "https")` and hostname present; resolve all addresses with `socket.getaddrinfo` and reject any `ipaddress.ip_address` that `.is_private`, `.is_loopback`, `.is_link_local`, `.is_multicast`, `.is_reserved`, or `.is_unspecified`. Stream up to `5_242_880` bytes (`urllib.request.urlopen(..., timeout=10)`), raising `ValueError` if exceeded, disabling cross-host private redirects via custom `HTTPRedirectHandler`.
- `live_api_fetcher.py`: Support real Bearer requests for `STRAVA` (`https://www.strava.com/api/v3/athlete/activities?per_page=30`) and `OURA` (`https://api.ouraring.com/v2/usercollection/daily_sleep`), mapping JSON responses via `normalize_tabular_records`; raise `ValueError` on HTTP errors or unsupported live token validation.
- Map `ValueError` in `twin_router.py` to `HTTPException(status_code=400, detail=str(exc))`. Read `os.environ.get("BIOTWIN_DB_PATH")` on each request factory so tests isolate SQLite cleanly.
- Update `scripts/readme/scanFastApiRoutes.mjs` regex (`/s` dotAll or `[\s\S]*?`) so routes with `response_model` or multiline signatures in `routers/*.py` are detected by `pnpm readme:sync`.

- [ ] **Step 4: Run full Python test suite to verify all tests pass**

Run: `pytest -v`
Expected: PASS across domain, infrastructure, and API suites.

- [ ] **Step 5: Commit**

```bash
git add services/physiological-engine/ scripts/readme/scanFastApiRoutes.mjs
git commit -m "feat(engine): expose connections ingestion, SSRF guard and interactive fusion API"
```

---

### Task 6: Next.js 3-Tab Reactive Workspace — Connections Catalog, CSV/URL/Token Modal & Fusion Workshop

**Files:**
- Modify: `apps/web/src/modules/biomarkers/presentation/components/hrv-analysis/atoms/HrvValueDisplay.tsx`
- Create: `apps/web/src/modules/twin/infrastructure/adapters/twinApiAdapter.ts`
- Create: `apps/web/src/modules/twin/application/hooks/useUnifiedTwin.ts`
- Create: `apps/web/src/modules/twin/presentation/atoms/SourceBadge.tsx`
- Create: `apps/web/src/modules/twin/presentation/molecules/ReadinessKpiStrip.tsx`
- Create: `apps/web/src/modules/twin/presentation/organisms/UnifiedFeedPanel.tsx`
- Create: `apps/web/src/modules/connections/presentation/molecules/ProviderCard.tsx`
- Create: `apps/web/src/modules/connections/presentation/organisms/ConnectionModal.tsx`
- Create: `apps/web/src/modules/connections/presentation/organisms/ConnectionsCatalogPanel.tsx`
- Create: `apps/web/src/modules/fusion/presentation/molecules/PriorityOrderCard.tsx`
- Create: `apps/web/src/modules/fusion/presentation/molecules/ConflictResolutionCard.tsx`
- Create: `apps/web/src/modules/fusion/presentation/organisms/FusionWorkshopPanel.tsx`
- Create: `apps/web/src/modules/twin/presentation/organisms/BioTwinWorkspace.tsx`
- Modify: `apps/web/src/app/page.tsx`

**Interfaces:**
- Consumes: All DTOs from `@biotwin/shared-types` and FastAPI base URL `process.env.NEXT_PUBLIC_ENGINE_URL ?? 'http://localhost:8000'`
- Produces:
  - `HrvValueDisplay` accepting `{ rmssdMs: number | null; baselineMs: number | null }` (renders `"--"` and `"Aucun relevé"` when `null` or `baselineMs <= 0`)
  - `twinApiAdapter` (`fetchSnapshot`, `ingestProvider`, `disconnectProvider`, `updatePreferences`, `setOverride`)
  - `useUnifiedTwin()` hook returning `{ snapshot, isLoading, isMutating, error, notice, connectProvider, disconnectProvider, updatePriorityOrder, resolveConflict, refresh }`
  - `BioTwinWorkspace` 3-tab interactive UI (`Vue Unifiée`, `Connexions`, `Atelier de Fusion`)

- [ ] **Step 1: Update `HrvValueDisplay.tsx` to safely handle `null` / `0` baseline and implement `twinApiAdapter.ts` + `useUnifiedTwin.ts`**

Ensure `HrvValueDisplay` never divides by zero or renders `NaN%`. Implement `twinApiAdapter.ts` with typed `fetch` calls and error message extraction (`detail` field from FastAPI `400` responses). Implement `useUnifiedTwin.ts` managing initial load and optimistic/immediate snapshot replacement from mutation responses.

- [ ] **Step 2: Build atomic/molecular/organism UI components for the 3 tabs (`<= 120` lines each, 1 component per file)**

- `ReadinessKpiStrip.tsx`: 4 cards (`HrvValueDisplay`, Banister Readiness score with positive/negative color badge, Sources Connectées `X / 8`, Séances Unifiées & Charge TRIMP totale + badge de conflits détectés).
- `UnifiedFeedPanel.tsx`: Two side-by-side / stacked sections (**Séances d'entraînement unifiées** & **Relevés VFC nocturnes unifiés**) showing `SourceBadge` pills, fusion resolution tag (`Prioritaire`, `Fusion enrichie`, `Séparé`), and empty-state CTA button jumping to the `Connexions` tab.
- `ConnectionsCatalogPanel.tsx` + `ProviderCard.tsx` + `ConnectionModal.tsx`: Clickable cards for all 8 apps; modal displays tabs only for `descriptor.enabledMethods` (`Fichier CSV` with `<input type="file" accept=".csv,.json" />` reading text via `FileReader` + textarea preview, `Lien URL` input, `Token API` password input when enabled, and `Synchronisation d'exemple` 1-click button), plus `Déconnecter la source` when `connection.connected`.
- `FusionWorkshopPanel.tsx` + `PriorityOrderCard.tsx` + `ConflictResolutionCard.tsx`: Two reorderable priority lists (**Ordre prioritaire Biomarqueurs VFC** & **Ordre prioritaire Séances TRIMP** with ↑ / ↓ buttons) and interactive cards for each `OverlapConflictDto` comparing raw values across apps with 1-click buttons for `Source prioritaire` (+ provider selector dropdown/pills), `Fusionner les relevés`, and `Garder séparés` (for workouts).
- `BioTwinWorkspace.tsx` & `page.tsx`: Connect header, KPI strip, tab switcher (with conflict count badge on **Atelier de Fusion**), error/success toast banner, and active tab panel.

- [ ] **Step 3: Verify strict TypeScript, Next.js production build, line-count compliance (`<= 120` lines), end-to-end API + UI rendering, and `README.md` sync**

Run:
1. `corepack pnpm --filter web exec tsc --noEmit` -> Expected: exit `0`
2. `corepack pnpm --filter web build` -> Expected: Next.js production build succeeds
3. Line-count & `any` check across all `.py`, `.ts`, `.tsx`, `.mjs` files -> Expected: every code file `<= 120` lines, zero `: any` / `as any`
4. Start backend (`uvicorn`) & verify live HTTP workflow + update `README.md` (`PROGRESS` + `PROGRESS-LOG` + `node scripts/readme/sync.mjs`).

- [ ] **Step 4: Commit**

```bash
git add apps/web/ README.md
git commit -m "feat(web): add multi-app connections hub, CSV/URL importer and fusion workshop"
```
