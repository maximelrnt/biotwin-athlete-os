import math
from src.domain.analytics.pmc_series import compute_pmc_series
from src.domain.analytics.workload_ratios import compute_acwr_and_monotony
from src.domain.analytics.race_predictor import predict_endurance_races


def test_pmc_series_empty_and_ewma_progression() -> None:
    assert compute_pmc_series([]) == []

    history = [(f"2026-11-{day:02d}", 80.0) for day in range(1, 15)]
    series = compute_pmc_series(history)
    assert len(series) == 14
    assert series[-1].ctl > series[0].ctl
    assert series[-1].atl > series[-1].ctl
    assert series[-1].tsb < 0.0
    assert all(math.isfinite(p.ctl) and math.isfinite(p.atl) for p in series)


def test_acwr_and_monotony_cold_start_clamps_prevent_division_by_zero() -> None:
    empty = compute_acwr_and_monotony([])
    assert empty.acwr == 0.0
    assert empty.zone == "UNDERTRAINED"

    zero_load = compute_acwr_and_monotony([0.0] * 10)
    assert zero_load.acwr == 0.0
    assert zero_load.monotony == 0.0
    assert math.isfinite(zero_load.strain)

    flat_load = compute_acwr_and_monotony([50.0] * 28)
    assert 0.8 <= flat_load.acwr <= 1.3
    assert flat_load.zone == "SWEET_SPOT"
    assert flat_load.monotony == 10.0  # clamped when std == 0 -> 50/5
    assert flat_load.strain == round(350.0 * 10.0, 1)


def test_race_predictor_orders_distances_and_responds_to_freshness() -> None:
    fatigued = predict_endurance_races(vo2max=54.0, ctl=55.0, tsb=-20.0)
    fresh = predict_endurance_races(vo2max=54.0, ctl=55.0, tsb=15.0)
    assert [p.distance_key for p in fresh] == [
        "5K",
        "10K",
        "SEMI",
        "MARATHON",
        "HALF_IRONMAN_70_3",
    ]
    assert fresh[0].predicted_seconds < fresh[1].predicted_seconds < fresh[2].predicted_seconds < fresh[3].predicted_seconds
    assert fresh[2].predicted_seconds < fatigued[2].predicted_seconds
