from src.application.twin.build_twin_snapshot import build_twin_snapshot
from src.domain.connectors.provider_catalog import (
    DEFAULT_HRV_PRIORITY,
    DEFAULT_WORKOUT_PRIORITY,
    PROVIDER_CATALOG,
)
from src.domain.fusion.ports.biotwin_repository import BioTwinRepository


def save_fusion_preferences(
    repo: BioTwinRepository,
    hrv_priority_order: list[str],
    workout_priority_order: list[str],
    athlete_id: str = "default",
) -> dict[str, object]:
    valid_ids = {d.id for d in PROVIDER_CATALOG}
    clean_hrv = [p.strip().upper() for p in hrv_priority_order if p.strip()]
    clean_workout = [p.strip().upper() for p in workout_priority_order if p.strip()]

    unknown = (set(clean_hrv) | set(clean_workout)) - valid_ids
    if unknown:
        raise ValueError(f"Unknown providers in priority order: {', '.join(sorted(unknown))}")

    full_hrv = list(dict.fromkeys([*clean_hrv, *DEFAULT_HRV_PRIORITY]))
    full_workout = list(dict.fromkeys([*clean_workout, *DEFAULT_WORKOUT_PRIORITY]))
    repo.save_preferences(athlete_id, full_hrv, full_workout)
    return {"snapshot": build_twin_snapshot(repo, athlete_id)}
