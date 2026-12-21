from src.domain.connectors.provider_catalog import DEFAULT_HRV_PRIORITY, DEFAULT_WORKOUT_PRIORITY, PROVIDER_CATALOG
from src.domain.fusion.formulas.hrv_fusion import fuse_hrv_readings
from src.domain.fusion.formulas.twin_readiness_summary import compute_twin_summary
from src.domain.fusion.formulas.workout_clustering import cluster_overlapping_workouts
from src.domain.fusion.formulas.workout_fusion import fuse_workout_clusters
from src.domain.fusion.models.raw_records import FusionOverride, RawHrvRecord, RawWorkoutRecord
from src.domain.fusion.models.unified_records import TwinSummary, UnifiedHrv, UnifiedWorkout


def test_provider_catalog_covers_all_eight_apps():
    ids = [entry.id for entry in PROVIDER_CATALOG]
    assert ids == ["STRAVA", "GARMIN", "APPLE_HEALTH", "OURA", "WHOOP", "POLAR", "COROS", "ZWIFT"]
    assert len(DEFAULT_HRV_PRIORITY) == 8 and len(DEFAULT_WORKOUT_PRIORITY) == 8


def test_hrv_priority_and_enriched_merge():
    raw = [
        RawHrvRecord("GARMIN", "g1", "2026-11-24", "2026-11-24T06:00:00Z", 62.0, 78.0, 51.0, 32.0),
        RawHrvRecord("OURA", "o1", "2026-11-24", "2026-11-24T06:30:00Z", 70.0, 86.0, 49.0, 24.0),
    ]
    unified, conflicts = fuse_hrv_readings(raw, ["OURA", "GARMIN"], {})
    assert len(conflicts) == 1
    assert conflicts[0].conflict_key == "hrv:2026-11-24"
    assert conflicts[0].effective_winner == "OURA"
    assert unified[0].rmssd_ms == 70.0
    assert unified[0].sources == ("OURA",)

    merged, merge_conflicts = fuse_hrv_readings(
        raw, ["OURA", "GARMIN"], {"hrv:2026-11-24": FusionOverride("hrv:2026-11-24", "ENRICHED_MERGE", None)}
    )
    assert merged[0].rmssd_ms == 66.0
    assert set(merged[0].sources) == {"OURA", "GARMIN"}
    assert merge_conflicts[0].effective_winner is None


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
    unified_mer, _ = fuse_workout_clusters(clusters, ["STRAVA", "GARMIN"], {key: FusionOverride(key, "ENRICHED_MERGE", None)})
    assert unified_mer[0].hr_avg == 152.0 and unified_mer[0].duration_min == 51.0
    assert unified_mer[0].trimp_score == 90.0 and set(unified_mer[0].sources) == {"STRAVA", "GARMIN"}

    unified_sep, _ = fuse_workout_clusters(clusters, ["GARMIN", "STRAVA"], {key: FusionOverride(key, "KEEP_SEPARATE", None)})
    assert len(unified_sep) == 2

    separate_sessions = [
        RawWorkoutRecord("GARMIN", "gw1", "2026-11-24", "RUNNING", 30.0, 145.0, 2, 42.0, "Footing matin"),
        RawWorkoutRecord("STRAVA", "sw2", "2026-11-24", "RUNNING", 95.0, 162.0, 4, 185.0, "Séance longue soir"),
    ]
    assert len(cluster_overlapping_workouts(separate_sessions)) == 2


def test_stale_preferred_provider_falls_back_gracefully():
    raw = [RawHrvRecord("GARMIN", "g1", "2026-11-24", "2026-11-24T06:00:00Z", 64.0, 80.0, 50.0, 30.0)]
    unified, conflicts = fuse_hrv_readings(
        raw, ["OURA", "GARMIN"], {"hrv:2026-11-24": FusionOverride("hrv:2026-11-24", "PRIORITY_SOURCE", "STRAVA")}
    )
    assert len(unified) == 1 and unified[0].rmssd_ms == 64.0 and conflicts == []

    multi = [
        RawHrvRecord("GARMIN", "g1", "2026-11-24", "2026-11-24T06:00:00Z", 62.0, 78.0, 51.0, 32.0),
        RawHrvRecord("OURA", "o1", "2026-11-24", "2026-11-24T06:30:00Z", 70.0, 86.0, 49.0, 24.0),
    ]
    u_fb, c_fb = fuse_hrv_readings(
        multi, ["OURA", "GARMIN"], {"hrv:2026-11-24": FusionOverride("hrv:2026-11-24", "KEEP_SEPARATE", "STRAVA")}
    )
    assert u_fb[0].rmssd_ms == 70.0 and u_fb[0].resolution == "PRIORITY_SOURCE"
    assert c_fb[0].selected_strategy == "PRIORITY_SOURCE" and c_fb[0].effective_winner == "OURA"


def test_empty_state_summary_handles_zero_records():
    summary = compute_twin_summary([], [], active_sources_count=0, conflicts_count=0)
    assert isinstance(summary, TwinSummary)
    assert summary.latest_rmssd_ms is None and summary.baseline_rmssd_ms is None
    assert summary.readiness_score == 0.0

    workouts = [
        UnifiedWorkout("w2", None, "2026-11-24", "RUNNING", 50.0, 150.0, 3, 90.0, "Run", ("GARMIN",), (), "SINGLE_SOURCE"),
        UnifiedWorkout("w1", None, "2026-11-20", "CYCLING", 60.0, 145.0, 2, 70.0, "Ride", ("ZWIFT",), (), "SINGLE_SOURCE"),
    ]
    hrvs = [
        UnifiedHrv("2026-11-24", None, 72.0, 90.0, 48.0, 22.0, ("OURA",), "SINGLE_SOURCE"),
        UnifiedHrv("2026-11-23", None, 68.0, 85.0, 50.0, 25.0, ("OURA",), "SINGLE_SOURCE"),
    ]
    populated = compute_twin_summary(workouts, hrvs, active_sources_count=2, conflicts_count=1)
    assert populated.latest_rmssd_ms == 72.0 and populated.baseline_rmssd_ms == 70.0
    assert populated.total_trimp_score == 160.0
