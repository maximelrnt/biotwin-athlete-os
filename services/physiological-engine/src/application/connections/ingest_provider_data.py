from src.application.twin.build_twin_snapshot import build_twin_snapshot
from src.domain.connectors.provider_catalog import PROVIDER_CATALOG
from src.domain.fusion.ports.biotwin_repository import BioTwinRepository
from src.infrastructure.connectors.http.live_api_fetcher import fetch_live_provider_records
from src.infrastructure.connectors.http.safe_url_fetcher import fetch_safe_remote_payload
from src.infrastructure.connectors.normalizers.payload_normalizer import normalize_tabular_records
from src.infrastructure.connectors.sample.sample_datasets import generate_sample_dataset


def ingest_provider_data(
    repo: BioTwinRepository,
    provider: str,
    method: str,
    athlete_id: str = "default",
    api_token: str | None = None,
    remote_url: str | None = None,
    csv_content: str | None = None,
    account_label: str | None = None,
) -> dict[str, object]:
    key = provider.strip().upper()
    descriptor = next((d for d in PROVIDER_CATALOG if d.id == key), None)
    if descriptor is None:
        raise ValueError(f"Unsupported provider: {provider}")

    clean_method = method.strip().upper()
    if clean_method not in descriptor.enabled_methods:
        raise ValueError(f"Ingestion method {clean_method} is not enabled for {key}")

    if clean_method == "SAMPLE_SYNC":
        workouts, hrv = generate_sample_dataset(key)
    elif clean_method == "CSV_UPLOAD":
        if not csv_content or not csv_content.strip():
            raise ValueError("csvContent is required for CSV_UPLOAD")
        workouts, hrv = normalize_tabular_records(key, csv_content)
    elif clean_method == "REMOTE_URL":
        if not remote_url or not remote_url.strip():
            raise ValueError("remoteUrl is required for REMOTE_URL")
        raw_payload = fetch_safe_remote_payload(remote_url)
        workouts, hrv = normalize_tabular_records(key, raw_payload)
    elif clean_method == "API_TOKEN":
        if not api_token or not api_token.strip():
            raise ValueError("apiToken is required for API_TOKEN")
        workouts, hrv = fetch_live_provider_records(key, api_token)
    else:
        raise ValueError(f"Unsupported ingestion method: {method}")

    if "WORKOUTS" not in descriptor.categories:
        workouts = []
    if "HRV" not in descriptor.categories:
        hrv = []
    if not workouts and not hrv:
        raise ValueError("No valid records for provider categories")

    label = account_label.strip() if account_label and account_label.strip() else None
    repo.upsert_connection(athlete_id, key, clean_method, label)
    imported_workouts = repo.upsert_raw_workouts(athlete_id, workouts)
    imported_hrv = repo.upsert_raw_hrv(athlete_id, hrv)

    return {
        "snapshot": build_twin_snapshot(repo, athlete_id),
        "stats": {
            "provider": key,
            "importedWorkouts": imported_workouts,
            "importedHrv": imported_hrv,
        },
    }
