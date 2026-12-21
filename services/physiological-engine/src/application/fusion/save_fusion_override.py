from src.application.twin.build_twin_snapshot import build_twin_snapshot
from src.domain.connectors.provider_catalog import PROVIDER_CATALOG
from src.domain.fusion.models.raw_records import FusionOverride
from src.domain.fusion.ports.biotwin_repository import BioTwinRepository


def save_fusion_override(
    repo: BioTwinRepository,
    conflict_key: str,
    strategy: str,
    preferred_provider: str | None = None,
    athlete_id: str = "default",
) -> dict[str, object]:
    clean_key = conflict_key.strip()
    if not clean_key:
        raise ValueError("conflictKey cannot be empty")

    clean_strategy = strategy.strip().upper()
    if clean_strategy not in ("PRIORITY_SOURCE", "ENRICHED_MERGE", "KEEP_SEPARATE"):
        raise ValueError(f"Unsupported fusion strategy: {strategy}")
    if clean_key.startswith("hrv:") and clean_strategy == "KEEP_SEPARATE":
        raise ValueError("KEEP_SEPARATE strategy is not supported for HRV conflicts")

    clean_pref: str | None = None
    if preferred_provider and preferred_provider.strip():
        clean_pref = preferred_provider.strip().upper()
        if not any(d.id == clean_pref for d in PROVIDER_CATALOG):
            raise ValueError(f"Unsupported preferredProvider: {preferred_provider}")

    repo.save_override(
        athlete_id,
        FusionOverride(
            conflict_key=clean_key,
            strategy=clean_strategy,
            preferred_provider=clean_pref,
        ),
    )
    return {"snapshot": build_twin_snapshot(repo, athlete_id)}
