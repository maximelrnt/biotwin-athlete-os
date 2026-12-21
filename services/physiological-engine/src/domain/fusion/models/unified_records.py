from dataclasses import dataclass

from src.domain.fusion.models.raw_records import RawHrvRecord, RawWorkoutRecord


@dataclass(frozen=True)
class OverlapConflict:
    conflict_key: str
    category: str
    date: str
    sport: str | None
    selected_strategy: str
    preferred_provider: str | None
    effective_winner: str | None
    workout_candidates: tuple[RawWorkoutRecord, ...]
    hrv_candidates: tuple[RawHrvRecord, ...]


@dataclass(frozen=True)
class UnifiedWorkout:
    id: str
    conflict_key: str | None
    date: str
    sport: str
    duration_min: float
    hr_avg: float | None
    intensity_zone: int
    trimp_score: float
    title: str
    sources: tuple[str, ...]
    suppressed_sources: tuple[str, ...]
    resolution: str


@dataclass(frozen=True)
class UnifiedHrv:
    date: str
    conflict_key: str | None
    rmssd_ms: float
    sdnn_ms: float
    resting_hr_bpm: float
    stress_score: float
    sources: tuple[str, ...]
    resolution: str


@dataclass(frozen=True)
class TwinSummary:
    latest_rmssd_ms: float | None
    baseline_rmssd_ms: float | None
    latest_resting_hr_bpm: float | None
    readiness_score: float
    active_sources_count: int
    unified_workouts_count: int
    total_trimp_score: float
    unresolved_conflicts_count: int
