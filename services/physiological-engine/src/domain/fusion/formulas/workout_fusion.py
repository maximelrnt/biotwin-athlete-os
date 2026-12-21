from src.domain.fusion.models.raw_records import FusionOverride, RawWorkoutRecord
from src.domain.fusion.models.unified_records import OverlapConflict, UnifiedWorkout


def fuse_workout_clusters(
    clusters: list[list[RawWorkoutRecord]],
    priority_order: list[str],
    overrides: dict[str, FusionOverride],
) -> tuple[list[UnifiedWorkout], list[OverlapConflict]]:
    rank_map = {provider: idx for idx, provider in enumerate(priority_order)}
    group_indices: dict[tuple[str, str], int] = {}
    unified_list: list[UnifiedWorkout] = []
    conflicts: list[OverlapConflict] = []

    for cluster in clusters:
        if not cluster:
            continue
        ordered = sorted(
            cluster, key=lambda w: (rank_map.get(w.provider, len(priority_order)), w.provider, w.external_id)
        )
        distinct_providers = list(dict.fromkeys(w.provider for w in ordered))
        if len(distinct_providers) < 2:
            for item in ordered:
                hr = round(item.hr_avg, 1) if item.hr_avg is not None else None
                unified_list.append(
                    UnifiedWorkout(
                        f"{item.provider.lower()}:{item.external_id}", None, item.date, item.sport,
                        round(item.duration_min, 1), hr, item.intensity_zone, round(item.trimp_score, 1),
                        item.title, (item.provider,), (), "SINGLE_SOURCE",
                    )
                )
            continue

        head = ordered[0]
        gkey = (head.date, head.sport)
        idx = group_indices.get(gkey, 0)
        group_indices[gkey] = idx + 1
        conflict_key = f"workout:{head.date}:{head.sport}:{idx}"
        override = overrides.get(conflict_key)
        raw_strat = override.strategy if override else "PRIORITY_SOURCE"
        strategy = raw_strat if raw_strat in ("PRIORITY_SOURCE", "ENRICHED_MERGE", "KEEP_SEPARATE") else "PRIORITY_SOURCE"
        preferred = override.preferred_provider if override else None

        per_provider: dict[str, RawWorkoutRecord] = {}
        for item in ordered:
            per_provider.setdefault(item.provider, item)
        candidates = list(per_provider.values())

        if strategy == "KEEP_SEPARATE":
            effective_winner = None
            for item in ordered:
                hr = round(item.hr_avg, 1) if item.hr_avg is not None else None
                unified_list.append(
                    UnifiedWorkout(
                        f"{item.provider.lower()}:{item.external_id}", conflict_key, item.date, item.sport,
                        round(item.duration_min, 1), hr, item.intensity_zone, round(item.trimp_score, 1),
                        item.title, (item.provider,), (), "KEEP_SEPARATE",
                    )
                )
        elif strategy == "ENRICHED_MERGE":
            effective_winner = None
            hr_val = next((w.hr_avg for w in candidates if w.hr_avg is not None), None)
            title_val = next((w.title for w in candidates if w.title.strip()), head.title)
            dur = round(sum(w.duration_min for w in candidates) / len(candidates), 1)
            trimp = round(sum(w.trimp_score for w in candidates) / len(candidates), 1)
            unified_list.append(
                UnifiedWorkout(
                    f"merged:{conflict_key}", conflict_key, head.date, head.sport, dur,
                    round(hr_val, 1) if hr_val is not None else None, head.intensity_zone, trimp,
                    title_val, tuple(distinct_providers), (), "ENRICHED_MERGE",
                )
            )
        else:
            winner = next((w for w in candidates if w.provider == preferred), candidates[0])
            effective_winner = winner.provider
            hr = round(winner.hr_avg, 1) if winner.hr_avg is not None else None
            suppressed = tuple(p for p in distinct_providers if p != winner.provider)
            unified_list.append(
                UnifiedWorkout(
                    f"{winner.provider.lower()}:{winner.external_id}", conflict_key, winner.date, winner.sport,
                    round(winner.duration_min, 1), hr, winner.intensity_zone, round(winner.trimp_score, 1),
                    winner.title, (winner.provider,), suppressed, "PRIORITY_SOURCE",
                )
            )

        conflicts.append(
            OverlapConflict(
                conflict_key, "WORKOUTS", head.date, head.sport, strategy,
                preferred, effective_winner, tuple(candidates), (),
            )
        )

    unified_list.sort(key=lambda w: (w.date, w.id), reverse=True)
    conflicts.sort(key=lambda c: (c.date, c.conflict_key), reverse=True)
    return unified_list, conflicts
