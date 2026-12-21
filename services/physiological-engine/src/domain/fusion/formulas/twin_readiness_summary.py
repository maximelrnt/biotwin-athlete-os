from datetime import date as dt_date, timedelta

from src.domain.fusion.models.unified_records import TwinSummary, UnifiedHrv, UnifiedWorkout
from src.domain.performance_banister.models.impulse_response import BanisterImpulseModel


def compute_twin_summary(
    workouts: list[UnifiedWorkout],
    hrv_list: list[UnifiedHrv],
    active_sources_count: int,
    conflicts_count: int,
) -> TwinSummary:
    sorted_hrv = sorted(hrv_list, key=lambda h: h.date, reverse=True)
    if sorted_hrv:
        latest_rmssd: float | None = round(sorted_hrv[0].rmssd_ms, 1)
        latest_rhr: float | None = round(sorted_hrv[0].resting_hr_bpm, 1)
        window = sorted_hrv[:7]
        baseline_rmssd: float | None = round(sum(h.rmssd_ms for h in window) / len(window), 1)
    else:
        latest_rmssd = None
        latest_rhr = None
        baseline_rmssd = None

    total_trimp = round(sum(w.trimp_score for w in workouts), 1)
    if not workouts:
        readiness = 0.0
    else:
        daily_load: dict[dt_date, float] = {}
        for workout in workouts:
            day = dt_date.fromisoformat(workout.date[:10])
            daily_load[day] = daily_load.get(day, 0.0) + workout.trimp_score

        min_day = min(daily_load.keys())
        max_day = max(daily_load.keys())
        span_days = (max_day - min_day).days + 1
        start_day = max_day - timedelta(days=13) if span_days < 14 else min_day
        total_days = (max_day - start_day).days + 1
        daily_trimps = [
            daily_load.get(start_day + timedelta(days=offset), 0.0)
            for offset in range(total_days)
        ]
        raw_readiness = BanisterImpulseModel().compute_daily_readiness(daily_trimps)
        readiness = round(raw_readiness, 1)

    return TwinSummary(
        latest_rmssd_ms=latest_rmssd,
        baseline_rmssd_ms=baseline_rmssd,
        latest_resting_hr_bpm=latest_rhr,
        readiness_score=readiness,
        active_sources_count=active_sources_count,
        unified_workouts_count=len(workouts),
        total_trimp_score=total_trimp,
        unresolved_conflicts_count=conflicts_count,
    )
