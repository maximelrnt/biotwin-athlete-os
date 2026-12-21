from pathlib import Path
from fastapi.testclient import TestClient
from src.domain.lifestyle.fueling_calculator import compute_carb_fuel_rule
from src.interfaces.api.rest.v1.main import app


def test_carb_fuel_rule_scales_from_30_to_90_gh() -> None:
    short = compute_carb_fuel_rule(45, high_intensity=False)
    long_hi = compute_carb_fuel_rule(150, high_intensity=True)
    assert short["carbsPerHourGrams"] == 30
    assert long_hi["carbsPerHourGrams"] == 90
    assert long_hi["dualSource"] is True


def test_lifestyle_overview_habit_toggle_and_letter(tmp_path: Path, monkeypatch) -> None:
    db_file = tmp_path / "lifestyle_test.db"
    monkeypatch.setenv("BIOTWIN_DB_PATH", str(db_file))
    client = TestClient(app)

    res = client.get("/api/v1/lifestyle")
    assert res.status_code == 200
    body = res.json()
    assert body["nutrition"]["proteinGrams"] == 212
    assert len(body["habits"]) == 4
    assert len(body["lifeBalance"]) == 5
    assert "Ta Semaine" in body["weeklyLetter"]["title"]

    tog = client.post("/api/v1/lifestyle/habits/toggle", json={"habitId": "hab-sleep", "completed": True})
    assert tog.status_code == 200
    sleep_h = next(h for h in tog.json()["habits"] if h["habitId"] == "hab-sleep")
    assert sleep_h["completedToday"] is True

    hyd = client.put("/api/v1/lifestyle/hydration", json={"glasses": 8})
    assert hyd.status_code == 200
    assert hyd.json()["nutrition"]["hydrationGlasses"] == 8
