import urllib.error
import urllib.request

from src.domain.fusion.models.raw_records import RawHrvRecord, RawWorkoutRecord
from src.infrastructure.connectors.normalizers.payload_normalizer import normalize_tabular_records


def fetch_live_provider_records(
    provider: str, api_token: str
) -> tuple[list[RawWorkoutRecord], list[RawHrvRecord]]:
    token = api_token.strip()
    if not token:
        raise ValueError("API token cannot be empty")

    key = provider.strip().upper()
    endpoints = {
        "STRAVA": "https://www.strava.com/api/v3/athlete/activities?per_page=30",
        "OURA": "https://api.ouraring.com/v2/usercollection/daily_sleep",
    }
    endpoint = endpoints.get(key)
    if endpoint is None:
        raise ValueError(
            f"Live token verification failed for {key}: OAuth partner endpoint unavailable; use CSV_UPLOAD or SAMPLE_SYNC"
        )

    request = urllib.request.Request(
        endpoint,
        headers={
            "Authorization": f"Bearer {token}",
            "Accept": "application/json",
            "User-Agent": "BioTwin-Connector/1.0",
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=10) as resp:
            body = resp.read(5_242_880).decode("utf-8", errors="replace")
    except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, OSError) as exc:
        raise ValueError(f"Live token verification failed for {key}: {exc}") from exc

    return normalize_tabular_records(key, body)
