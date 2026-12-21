from src.domain.connectors.provider_catalog import PROVIDER_CATALOG
from src.domain.fusion.formulas.hrv_fusion import fuse_hrv_readings
from src.domain.fusion.formulas.twin_readiness_summary import compute_twin_summary
from src.domain.fusion.formulas.workout_clustering import cluster_overlapping_workouts
from src.domain.fusion.formulas.workout_fusion import fuse_workout_clusters
from src.domain.fusion.ports.biotwin_repository import BioTwinRepository


def build_twin_snapshot(repo: BioTwinRepository, athlete_id: str = "default") -> dict[str, object]:
    raw_connections = {str(c["provider"]): c for c in repo.list_connections(athlete_id)}
    raw_workouts = repo.list_raw_workouts(athlete_id)
    raw_hrv = repo.list_raw_hrv(athlete_id)
    hrv_order, workout_order = repo.get_preferences(athlete_id)
    overrides = repo.get_overrides(athlete_id)

    workout_counts: dict[str, int] = {}
    for w in raw_workouts:
        workout_counts[w.provider] = workout_counts.get(w.provider, 0) + 1
    hrv_counts: dict[str, int] = {}
    for h in raw_hrv:
        hrv_counts[h.provider] = hrv_counts.get(h.provider, 0) + 1

    catalog_dtos = [
        {
            "id": desc.id,
            "label": desc.label,
            "tagline": desc.tagline,
            "categories": list(desc.categories),
            "enabledMethods": list(desc.enabled_methods),
            "accentHex": desc.accent_hex,
        }
        for desc in PROVIDER_CATALOG
    ]

    connection_dtos = []
    for desc in PROVIDER_CATALOG:
        stored = raw_connections.get(desc.id)
        connected = stored is not None and stored.get("status") == "CONNECTED"
        connection_dtos.append(
            {
                "provider": desc.id,
                "connected": connected,
                "method": stored["method"] if connected and stored else None,
                "lastSyncedAt": stored["last_synced_at"] if connected and stored else None,
                "accountLabel": stored["account_label"] if connected and stored else None,
                "workoutCount": workout_counts.get(desc.id, 0),
                "hrvCount": hrv_counts.get(desc.id, 0),
            }
        )

    clusters = cluster_overlapping_workouts(raw_workouts)
    unified_workouts, workout_conflicts = fuse_workout_clusters(clusters, workout_order, overrides)
    unified_hrv, hrv_conflicts = fuse_hrv_readings(raw_hrv, hrv_order, overrides)
    all_conflicts = sorted(
        [*workout_conflicts, *hrv_conflicts], key=lambda c: (c.date, c.conflict_key), reverse=True
    )

    active_sources = sum(1 for c in connection_dtos if c["connected"])
    unresolved_count = sum(1 for c in all_conflicts if c.conflict_key not in overrides)
    summary = compute_twin_summary(unified_workouts, unified_hrv, active_sources, unresolved_count)

    conflict_dtos = [
        {
            "conflictKey": c.conflict_key, "category": c.category, "date": c.date, "sport": c.sport,
            "selectedStrategy": c.selected_strategy, "preferredProvider": c.preferred_provider,
            "effectiveWinner": c.effective_winner,
            "workoutCandidates": [
                {"provider": w.provider, "externalId": w.external_id, "date": w.date, "sport": w.sport,
                 "durationMin": w.duration_min, "hrAvg": w.hr_avg, "intensityZone": w.intensity_zone,
                 "trimpScore": w.trimp_score, "title": w.title} for w in c.workout_candidates
            ],
            "hrvCandidates": [
                {"provider": h.provider, "externalId": h.external_id, "date": h.date, "rmssdMs": h.rmssd_ms,
                 "sdnnMs": h.sdnn_ms, "restingHrBpm": h.resting_hr_bpm, "stressScore": h.stress_score}
                for h in c.hrv_candidates
            ],
        }
        for c in all_conflicts
    ]

    return {
        "catalog": catalog_dtos,
        "connections": connection_dtos,
        "preferences": {"hrvPriorityOrder": hrv_order, "workoutPriorityOrder": workout_order},
        "conflicts": conflict_dtos,
        "unifiedWorkouts": [
            {"id": w.id, "conflictKey": w.conflict_key, "date": w.date, "sport": w.sport,
             "durationMin": w.duration_min, "hrAvg": w.hr_avg, "intensityZone": w.intensity_zone,
             "trimpScore": w.trimp_score, "title": w.title, "sources": list(w.sources),
             "suppressedSources": list(w.suppressed_sources), "resolution": w.resolution}
            for w in unified_workouts
        ],
        "unifiedHrv": [
            {"date": h.date, "conflictKey": h.conflict_key, "rmssdMs": h.rmssd_ms, "sdnnMs": h.sdnn_ms,
             "restingHrBpm": h.resting_hr_bpm, "stressScore": h.stress_score, "sources": list(h.sources),
             "resolution": h.resolution}
            for h in unified_hrv
        ],
        "summary": {
            "latestRmssdMs": summary.latest_rmssd_ms, "baselineRmssdMs": summary.baseline_rmssd_ms,
            "latestRestingHrBpm": summary.latest_resting_hr_bpm, "readinessScore": summary.readiness_score,
            "activeSourcesCount": summary.active_sources_count, "unifiedWorkoutsCount": summary.unified_workouts_count,
            "totalTrimpScore": summary.total_trimp_score,
            "unresolvedConflictsCount": summary.unresolved_conflicts_count,
        },
    }
