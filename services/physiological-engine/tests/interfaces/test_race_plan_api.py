from pathlib import Path
from fastapi.testclient import TestClient
from src.interfaces.api.rest.v1.main import app


def test_race_plan_zones_steps_and_idempotent_demo_seed(tmp_path: Path, monkeypatch) -> None:
    db_file = tmp_path / "race_plan_test.db"
    monkeypatch.setenv("BIOTWIN_DB_PATH", str(db_file))
    client = TestClient(app)

    seed1 = client.post("/api/v1/os/seed-demo")
    assert seed1.status_code == 200
    assert seed1.json()["workoutsAdded"] == 42
    assert seed1.json()["hrvAdded"] == 42

    seed2 = client.post("/api/v1/os/seed-demo")
    assert seed2.status_code == 200
    assert seed2.json()["workoutsAdded"] == 0
    assert seed2.json()["hrvAdded"] == 0

    plan_res = client.get("/api/v1/race-plan")
    assert plan_res.status_code == 200
    plan = plan_res.json()
    assert plan["totalWeeks"] == 27
    assert plan["currentWeek"] == 7
    assert len(plan["phases"]) == 4
    assert len(plan["weeklySessions"]) == 7

    z_res = client.put(
        "/api/v1/race-plan/zones",
        json={"ftpWatts": 240, "thresholdPaceLabel": "4'08/km", "thresholdHrBpm": 169, "cssSwimLabel": "1'49/100m"},
    )
    assert z_res.status_code == 200
    assert z_res.json()["ftpWatts"] == 240

    step_res = client.patch(
        "/api/v1/race-plan/sessions/sess-tue-run/steps",
        json={"stepNumber": 4, "completed": True},
    )
    assert step_res.status_code == 200
    step4 = next(s for s in step_res.json()["steps"] if s["stepNumber"] == 4)
    assert step4["completed"] is True
