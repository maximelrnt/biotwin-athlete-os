from src.application.twin.build_twin_snapshot import build_twin_snapshot
from src.domain.connectors.provider_catalog import PROVIDER_CATALOG
from src.domain.fusion.ports.biotwin_repository import BioTwinRepository


def disconnect_provider(
    repo: BioTwinRepository, provider: str, athlete_id: str = "default"
) -> dict[str, object]:
    key = provider.strip().upper()
    if not any(d.id == key for d in PROVIDER_CATALOG):
        raise ValueError(f"Unsupported provider: {provider}")
    repo.delete_provider_data(athlete_id, key)
    return {"snapshot": build_twin_snapshot(repo, athlete_id)}
