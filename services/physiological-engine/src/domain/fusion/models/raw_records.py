from dataclasses import dataclass


@dataclass(frozen=True)
class RawWorkoutRecord:
    provider: str
    external_id: str
    date: str
    sport: str
    duration_min: float
    hr_avg: float | None
    intensity_zone: int
    trimp_score: float
    title: str
    start_time_utc: str | None = None


@dataclass(frozen=True)
class RawHrvRecord:
    provider: str
    external_id: str
    date: str
    timestamp_utc: str
    rmssd_ms: float
    sdnn_ms: float
    resting_hr_bpm: float
    stress_score: float


@dataclass(frozen=True)
class FusionOverride:
    conflict_key: str
    strategy: str
    preferred_provider: str | None = None
