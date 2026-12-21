from datetime import date, datetime, timedelta, timezone
from src.application.twin.build_twin_snapshot import build_twin_snapshot
from src.domain.analytics.anatomical_load import compute_anatomical_load
from src.domain.analytics.athlete_profile import (
    build_health_bento_summary,
    compute_athlete_radar_axes,
)
from src.domain.analytics.environmental_efficiency import (
    build_weather_windows_7d,
    build_wind_rose_sectors,
    compute_dew_point_regression,
    synthesize_dew_point_samples,
)
from src.domain.analytics.pmc_series import compute_pmc_series
from src.domain.analytics.race_predictor import predict_endurance_races
from src.domain.analytics.workload_ratios import compute_acwr_and_monotony
from src.domain.fusion.ports.biotwin_repository import BioTwinRepository


def _build_90d_heatmap(
    by_day_trimp: dict[str, float],
    by_day_count: dict[str, int],
    end_day: date,
) -> list[dict[str, object]]:
    out: list[dict[str, object]] = []
    for offset in range(89, -1, -1):
        d_iso = (end_day - timedelta(days=offset)).isoformat()
        trimp = round(by_day_trimp.get(d_iso, 0.0), 1)
        level = 0 if trimp <= 0 else (1 if trimp < 45 else (2 if trimp < 85 else (3 if trimp < 130 else 4)))
        out.append({"date": d_iso, "trimp": trimp, "sessionCount": by_day_count.get(d_iso, 0), "intensityLevel": level})
    return out


def get_endurance_analytics(repo: BioTwinRepository) -> dict[str, object]:
    snapshot = build_twin_snapshot(repo)
    workouts = snapshot["unifiedWorkouts"]
    hrv_list = snapshot["unifiedHrv"]
    summary = snapshot["summary"]

    by_day_trimp: dict[str, float] = {}
    by_day_count: dict[str, int] = {}
    for w in workouts:  # type: ignore[union-attr]
        d = str(w["date"])
        by_day_trimp[d] = by_day_trimp.get(d, 0.0) + float(w["trimpScore"])
        by_day_count[d] = by_day_count.get(d, 0) + 1

    today = date.today()
    last_42_days = [(today - timedelta(days=o)).isoformat() for o in range(41, -1, -1)]
    daily_pairs = [(d, by_day_trimp.get(d, 0.0)) for d in last_42_days]
    pmc_points = compute_pmc_series(daily_pairs)
    workload = compute_acwr_and_monotony([p.trimp for p in pmc_points])
    latest_ctl = pmc_points[-1].ctl if pmc_points else 0.0
    latest_tsb = pmc_points[-1].tsb if pmc_points else 0.0

    latest_rmssd = summary.get("latestRmssdMs")  # type: ignore[union-attr]
    baseline_rmssd = summary.get("baselineRmssdMs")  # type: ignore[union-attr]
    resting_hr = summary.get("latestRestingHrBpm")  # type: ignore[union-attr]
    readiness = float(summary.get("readinessScore", 0.0))  # type: ignore[union-attr,arg-type]

    vo2max = round(max(42.0, min(68.0, 48.0 + latest_ctl * 0.19)), 1)
    race_preds = predict_endurance_races(vo2max=vo2max, ctl=latest_ctl, tsb=latest_tsb)

    recent_7_set = set(last_42_days[-7:])
    weekly_sessions = sum(by_day_count.get(d, 0) for d in recent_7_set)
    day_names = ("Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim")
    last_7_labels = [((today - timedelta(days=o)).isoformat(), day_names[(today - timedelta(days=o)).weekday()]) for o in range(6, -1, -1)]

    dew_samples = synthesize_dew_point_samples(workouts)  # type: ignore[arg-type]
    baseline_val = float(baseline_rmssd) if isinstance(baseline_rmssd, (int, float)) and baseline_rmssd > 0 else 65.0
    dose_response = [
        {
            "date": str(h["date"]),
            "weeklyLoad": round(sum(by_day_trimp.get((date.fromisoformat(str(h["date"])) - timedelta(days=k)).isoformat(), 0.0) for k in range(7)), 1),
            "rmssdDeltaPct": round(((float(h["rmssdMs"]) - baseline_val) / baseline_val) * 100.0, 1),
            "sport": "MULTI",
        }
        for h in hrv_list[-18:]  # type: ignore[union-attr]
    ]

    return {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "pmcSeries": [{"date": p.date, "trimp": p.trimp, "ctl": p.ctl, "atl": p.atl, "tsb": p.tsb} for p in pmc_points],
        "workloadRatios": {
            "acwr": workload.acwr, "zone": workload.zone, "monotony": workload.monotony,
            "strain": workload.strain, "weeklyLoad": workload.weekly_load,
            "acuteLoad": workload.acute_load, "chronicLoad": workload.chronic_load,
        },
        "racePredictions": [
            {
                "distanceKey": r.distance_key, "label": r.label, "distanceKm": r.distance_km,
                "predictedSeconds": r.predicted_seconds, "formattedTime": r.formatted_time, "paceLabel": r.pace_label,
            }
            for r in race_preds
        ],
        "radarAxes": compute_athlete_radar_axes(latest_ctl, workload.acwr, latest_rmssd, baseline_rmssd, weekly_sessions, workload.monotony),  # type: ignore[arg-type]
        "dewPointRegression": compute_dew_point_regression(dew_samples),
        "windRose": build_wind_rose_sectors(len(workouts)),  # type: ignore[arg-type]
        "weatherWindows": build_weather_windows_7d(today),
        "calendarHeatmap90d": _build_90d_heatmap(by_day_trimp, by_day_count, today),
        "doseResponse": dose_response,
        "healthBento": build_health_bento_summary(latest_ctl, latest_tsb, readiness, latest_rmssd, resting_hr, last_7_labels),  # type: ignore[arg-type]
        "anatomicalLoad": compute_anatomical_load(workouts, resting_hr),  # type: ignore[arg-type]
    }
