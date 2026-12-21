import io
import socket
import urllib.request
import warnings
from email.message import Message
from pathlib import Path
import pytest

with warnings.catch_warnings():
    warnings.filterwarnings("ignore", message="Using `httpx` with `starlette.testclient` is deprecated")
    from fastapi.testclient import TestClient

from src.infrastructure.connectors.http.live_api_fetcher import fetch_live_provider_records
from src.infrastructure.connectors.http.safe_url_fetcher import fetch_safe_remote_payload
from src.interfaces.api.rest.v1.main import app


def test_ssrf_blocks_loopback_schemes_oversize_and_redirects(monkeypatch: pytest.MonkeyPatch) -> None:
    with pytest.raises(ValueError, match="blocked|scheme"):
        fetch_safe_remote_payload("http://127.0.0.1:8000/health")
    with pytest.raises(ValueError, match="scheme"):
        fetch_safe_remote_payload("file:///etc/passwd")

    def fake_public_dns(host: str, *args: object, **kwargs: object) -> list[tuple[object, ...]]:
        ip = "127.0.0.1" if host in ("internal.local", "127.0.0.1") else "93.184.216.34"
        return [(socket.AF_INET, socket.SOCK_STREAM, 6, "", (ip, 443))]

    monkeypatch.setattr(socket, "getaddrinfo", fake_public_dns)

    class FakeOpenerOversize:
        def open(self, req: object, timeout: float = 10) -> io.BytesIO:
            return io.BytesIO(b"x" * 5_242_881)

    monkeypatch.setattr(urllib.request, "build_opener", lambda *handlers: FakeOpenerOversize())
    with pytest.raises(ValueError, match="5 MB|size|exceed"):
        fetch_safe_remote_payload("https://public.example.com/huge.csv")

    captured_handlers: list[urllib.request.BaseHandler] = []

    def capture_opener(*handlers: urllib.request.BaseHandler) -> FakeOpenerOversize:
        captured_handlers.extend(handlers)
        return FakeOpenerOversize()

    monkeypatch.setattr(urllib.request, "build_opener", capture_opener)
    with pytest.raises(ValueError):
        fetch_safe_remote_payload("https://public.example.com/start")
    redirect_handler = next(h for h in captured_handlers if isinstance(h, urllib.request.HTTPRedirectHandler))
    req = urllib.request.Request("https://public.example.com/start")
    with pytest.raises(ValueError, match="blocked"):
        redirect_handler.redirect_request(req, io.BytesIO(b""), 302, "Found", Message(), "http://127.0.0.1/admin")


def test_live_api_fetcher_strava_oura_and_errors(monkeypatch: pytest.MonkeyPatch) -> None:
    with pytest.raises(ValueError, match="token"):
        fetch_live_provider_records("STRAVA", "   ")
    with pytest.raises(ValueError, match="token|WHOOP"):
        fetch_live_provider_records("WHOOP", "valid-token")

    def fake_urlopen(req: urllib.request.Request, timeout: float = 10) -> io.BytesIO:
        assert req.get_header("Authorization") == "Bearer sec-tok"
        if "strava.com" in req.full_url:
            body = b'[{"id": "s1", "start_date": "2026-11-25T08:00:00Z", "type": "Run", "moving_time": 2400}]'
        else:
            body = b'{"data": [{"id": "o1", "day": "2026-11-25", "average_hrv": 71, "resting_heart_rate": 48}]}'
        return io.BytesIO(body)

    monkeypatch.setattr(urllib.request, "urlopen", fake_urlopen)
    strava_w, _ = fetch_live_provider_records("STRAVA", "sec-tok")
    oura_w, oura_h = fetch_live_provider_records("OURA", "sec-tok")
    assert len(strava_w) == 1 and strava_w[0].provider == "STRAVA"
    assert len(oura_w) == 0 and len(oura_h) == 1 and oura_h[0].provider == "OURA"


def test_end_to_end_ingest_conflict_override_preferences_and_disconnect(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setenv("BIOTWIN_DB_PATH", str(tmp_path / "e2e.db"))
    client = TestClient(app)

    empty = client.get("/api/v1/twin/snapshot").json()
    assert len(empty["catalog"]) == 8
    assert len(empty["connections"]) == 8
    assert empty["summary"]["activeSourcesCount"] == 0

    r1 = client.post("/api/v1/connections/GARMIN/ingest", json={"method": "SAMPLE_SYNC"}).json()
    assert r1["stats"]["importedWorkouts"] >= 3
    r2 = client.post("/api/v1/connections/STRAVA/ingest", json={"method": "SAMPLE_SYNC"}).json()
    conflicts = r2["snapshot"]["conflicts"]
    assert len(conflicts) >= 1
    assert r2["snapshot"]["summary"]["unresolvedConflictsCount"] == len(conflicts)

    ckey = conflicts[0]["conflictKey"]
    r3 = client.put("/api/v1/fusion/overrides", json={"conflictKey": ckey, "strategy": "KEEP_SEPARATE"}).json()
    assert len(r3["snapshot"]["unifiedWorkouts"]) > len(r2["snapshot"]["unifiedWorkouts"])
    assert r3["snapshot"]["summary"]["unresolvedConflictsCount"] == len(conflicts) - 1

    csv_payload = "date,rmssd_ms,resting_hr\n2026-11-25,74,47\n"
    r4 = client.post(
        "/api/v1/connections/APPLE_HEALTH/ingest",
        json={"method": "CSV_UPLOAD", "csvContent": csv_payload},
    ).json()
    assert r4["stats"]["importedHrv"] == 1

    pref_resp = client.put(
        "/api/v1/fusion/preferences",
        json={"hrvPriorityOrder": ["APPLE_HEALTH", "GARMIN"], "workoutPriorityOrder": ["STRAVA", "GARMIN"]},
    )
    assert pref_resp.status_code == 200
    assert pref_resp.json()["snapshot"]["preferences"]["workoutPriorityOrder"][:2] == ["STRAVA", "GARMIN"]

    assert client.post("/api/v1/connections/UNKNOWN/ingest", json={"method": "SAMPLE_SYNC"}).status_code == 400
    assert client.post("/api/v1/connections/GARMIN/ingest", json={"method": "API_TOKEN", "apiToken": "x"}).status_code == 400
    assert client.post("/api/v1/connections/STRAVA/ingest", json={"method": "CSV_UPLOAD", "csvContent": csv_payload}).status_code == 400

    r5 = client.delete("/api/v1/connections/STRAVA").json()
    assert all(c["provider"] != "STRAVA" or not c["connected"] for c in r5["snapshot"]["connections"])
