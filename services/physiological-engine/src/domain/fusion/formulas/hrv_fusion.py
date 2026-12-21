from src.domain.fusion.models.raw_records import FusionOverride, RawHrvRecord
from src.domain.fusion.models.unified_records import OverlapConflict, UnifiedHrv


def fuse_hrv_readings(
    records: list[RawHrvRecord],
    priority_order: list[str],
    overrides: dict[str, FusionOverride],
) -> tuple[list[UnifiedHrv], list[OverlapConflict]]:
    rank_map = {provider: idx for idx, provider in enumerate(priority_order)}
    deduped: dict[tuple[str, str], RawHrvRecord] = {}
    for rec in records:
        deduped[(rec.provider, rec.external_id)] = rec

    by_date: dict[str, list[RawHrvRecord]] = {}
    for rec in deduped.values():
        by_date.setdefault(rec.date, []).append(rec)

    unified_list: list[UnifiedHrv] = []
    conflicts: list[OverlapConflict] = []

    for date in sorted(by_date.keys(), reverse=True):
        day_records = sorted(
            by_date[date],
            key=lambda r: (rank_map.get(r.provider, len(priority_order)), r.provider, r.external_id),
        )
        per_provider: dict[str, RawHrvRecord] = {}
        for rec in day_records:
            if rec.provider not in per_provider:
                per_provider[rec.provider] = rec
        candidates = list(per_provider.values())

        if len(candidates) == 1:
            sole = candidates[0]
            unified_list.append(
                UnifiedHrv(
                    date=date,
                    conflict_key=None,
                    rmssd_ms=round(sole.rmssd_ms, 1),
                    sdnn_ms=round(sole.sdnn_ms, 1),
                    resting_hr_bpm=round(sole.resting_hr_bpm, 1),
                    stress_score=round(sole.stress_score, 1),
                    sources=(sole.provider,),
                    resolution="SINGLE_SOURCE",
                )
            )
            continue

        conflict_key = f"hrv:{date}"
        override = overrides.get(conflict_key)
        raw_strategy = override.strategy if override else "PRIORITY_SOURCE"
        strategy = raw_strategy if raw_strategy in ("PRIORITY_SOURCE", "ENRICHED_MERGE") else "PRIORITY_SOURCE"
        preferred = override.preferred_provider if override else None

        if strategy == "ENRICHED_MERGE":
            count = len(candidates)
            unified_list.append(
                UnifiedHrv(
                    date=date,
                    conflict_key=conflict_key,
                    rmssd_ms=round(sum(c.rmssd_ms for c in candidates) / count, 1),
                    sdnn_ms=round(sum(c.sdnn_ms for c in candidates) / count, 1),
                    resting_hr_bpm=round(sum(c.resting_hr_bpm for c in candidates) / count, 1),
                    stress_score=round(sum(c.stress_score for c in candidates) / count, 1),
                    sources=tuple(c.provider for c in candidates),
                    resolution="ENRICHED_MERGE",
                )
            )
            effective_winner = None
        else:
            winner = next((c for c in candidates if c.provider == preferred), candidates[0])
            effective_winner = winner.provider
            unified_list.append(
                UnifiedHrv(
                    date=date,
                    conflict_key=conflict_key,
                    rmssd_ms=round(winner.rmssd_ms, 1),
                    sdnn_ms=round(winner.sdnn_ms, 1),
                    resting_hr_bpm=round(winner.resting_hr_bpm, 1),
                    stress_score=round(winner.stress_score, 1),
                    sources=(winner.provider,),
                    resolution="PRIORITY_SOURCE",
                )
            )

        conflicts.append(
            OverlapConflict(
                conflict_key=conflict_key,
                category="HRV",
                date=date,
                sport=None,
                selected_strategy=strategy,
                preferred_provider=preferred,
                effective_winner=effective_winner,
                workout_candidates=(),
                hrv_candidates=tuple(candidates),
            )
        )

    return unified_list, conflicts
