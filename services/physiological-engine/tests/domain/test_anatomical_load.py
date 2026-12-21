import math
from src.domain.analytics.anatomical_load import compute_anatomical_load


def test_anatomical_load_empty_and_pulse_hz() -> None:
    empty = compute_anatomical_load([], resting_hr_bpm=60.0)
    assert empty["pulseHz"] == 1.0
    assert len(empty["regions"]) == 6
    assert all(0.0 <= r["fatigueRatio"] <= 1.0 for r in empty["regions"])


def test_anatomical_load_running_heavily_loads_calves_and_quads() -> None:
    workouts = [
        {"sport": "RUNNING", "trimpScore": 140.0},
        {"sport": "RUNNING", "trimpScore": 160.0},
        {"sport": "RUNNING", "trimpScore": 150.0},
    ]
    res = compute_anatomical_load(workouts, resting_hr_bpm=48.0, stress_score=40.0)
    assert math.isclose(res["pulseHz"], 0.8, rel_tol=1e-3)
    by_id = {r["regionId"]: r for r in res["regions"]}
    assert by_id["CALVES_HAMSTRINGS"]["fatigueRatio"] > by_id["UPPER_BODY"]["fatigueRatio"]
    assert by_id["QUADS_GLUTES"]["fatigueRatio"] > 0.7
    assert by_id["CALVES_HAMSTRINGS"]["status"] == "SURCHARGE"
