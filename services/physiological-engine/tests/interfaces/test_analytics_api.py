from pathlib import Path
from fastapi.testclient import TestClient
from src.domain.analytics.environmental_efficiency import compute_dew_point_regression
from src.interfaces.api.rest.v1.main import app


def test_dew_point_regression_handles_less_than_two_points() -> None:
    empty = compute_dew_point_regression([])
    assert empty["slope"] == 0.0
    assert empty["rSquared"] == 0.0

    single = compute_dew_point_regression([{"date": "2026-12-01", "dewPointC": 12.0, "efficiencyFactor": 1.42, "sport": "RUNNING"}])
    assert single["slope"] == 0.0
    assert single["intercept"] == 1.42


def test_analytics_pro_endpoint_cold_start_and_full_payload(tmp_path: Path, monkeypatch) -> None:
    db_file = tmp_path / "analytics_test.db"
    monkeypatch.setenv("BIOTWIN_DB_PATH", str(db_file))
    client = TestClient(app)

    resp = client.get("/api/v1/analytics/pro")
    assert resp.status_code == 200
    body = resp.json()

    assert len(body["pmcSeries"]) == 42
    assert len(body["calendarHeatmap90d"]) == 90
    assert len(body["radarAxes"]) == 6
    assert all(0 <= axis["score"] <= 100 for axis in body["radarAxes"])
    assert len(body["weatherWindows"]) == 7
    assert len(body["windRose"]) == 8
    assert len(body["racePredictions"]) == 5
    assert body["workloadRatios"]["acwr"] == 0.0
    assert body["dewPointRegression"]["slope"] == 0.0

    bento = body["healthBento"]
    assert 40 <= bento["vo2maxEstimate"] <= 70
    assert 0 <= bento["bodyBattery"] <= 100
    assert len(bento["sleep7Nights"]) == 7
    assert len(bento["stressSamples"]) >= 6
