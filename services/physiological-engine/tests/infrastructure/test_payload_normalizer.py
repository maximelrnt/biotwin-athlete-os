import pytest

from src.infrastructure.connectors.normalizers.payload_normalizer import normalize_tabular_records
from src.infrastructure.connectors.normalizers.trimp_estimator import compute_workout_trimp
from src.infrastructure.connectors.sample.sample_datasets import generate_sample_dataset


def test_trimp_estimator_banister_zone_and_non_finite_guards() -> None:
    assert compute_workout_trimp(50.0, 155.0, 3) > 70.0
    assert compute_workout_trimp(50.0, 210.0, 5) == compute_workout_trimp(50.0, 190.0, 5)
    assert compute_workout_trimp(60.0, None, 0) == 48.0
    assert compute_workout_trimp(60.0, 45.0, 2) == 72.0
    assert compute_workout_trimp(40.0, float("nan"), 2) == 48.0
    assert compute_workout_trimp(0.0, 160.0, 4) == 0.0
    assert compute_workout_trimp(-15.0, 160.0, 4) == 0.0
    assert compute_workout_trimp(float("inf"), 160.0, 4) == 0.0


def test_csv_with_utf8_bom_semicolons_and_moving_time_seconds() -> None:
    csv_text = (
        "\ufeffdate;activity_type;moving_time;average_heartrate;name\n"
        "2026-11-23T07:30:00Z;Run;3000;155;Sortie Seuil\n"
    )
    workouts, hrv = normalize_tabular_records("STRAVA", csv_text)
    assert hrv == [] and len(workouts) == 1
    assert workouts[0].provider == "STRAVA" and workouts[0].date == "2026-11-23"
    assert workouts[0].start_time_utc == "2026-11-23T07:30:00Z"
    assert workouts[0].sport == "RUNNING" and workouts[0].duration_min == 50.0
    assert workouts[0].trimp_score > 70.0 and workouts[0].title == "Sortie Seuil"
    assert len(workouts[0].external_id) == 16


def test_mixed_csv_and_prepended_row_preserves_deterministic_external_id() -> None:
    single_csv = "date,rmssd_ms,resting_hr,sport,duration_min\n2026-11-23,68,49,Cycling,90\n"
    prepended_csv = (
        "date,rmssd_ms,resting_hr,sport,duration_min\n"
        "2026-11-24,71,48,Run,45\n"
        "2026-11-23,68,49,Cycling,90\n"
    )
    w_one, h_one = normalize_tabular_records("GARMIN", single_csv)
    w_two, h_two = normalize_tabular_records("GARMIN", prepended_csv)
    assert len(w_one) == 1 and len(h_one) == 1
    assert w_two[1].external_id == w_one[0].external_id
    assert h_two[1].external_id == h_one[0].external_id

    dup_csv = "date,sport,duration_min\n2026-11-23,Run,30\n2026-11-23,Run,30\n"
    w_dup, _ = normalize_tabular_records("GARMIN", dup_csv)
    assert len(w_dup) == 2 and w_dup[0].external_id != w_dup[1].external_id


def test_json_envelopes_nan_inf_filtering_and_calendar_validation() -> None:
    json_list = '[{"id":"act-9","start_date":"2026-11-22T18:00:00Z","type":"VirtualRide","elapsed_time":2700,"avg_hr":"NaN"}]'
    w1, h1 = normalize_tabular_records("ZWIFT", json_list)
    assert h1 == [] and len(w1) == 1
    assert w1[0].external_id == "act-9" and w1[0].hr_avg is None and w1[0].intensity_zone == 2

    csv_nan_dates = (
        "date,rmssd_ms,sport,duration_min,hr_avg\n"
        "2026-02-31,70,Run,40,150\n"
        "2026-99-99,70,Run,40,150\n"
        "2026-11-25,inf,Swim,40,nan\n"
    )
    w2, h2 = normalize_tabular_records("OURA", csv_nan_dates)
    assert h2 == [] and len(w2) == 1
    assert w2[0].date == "2026-11-25" and w2[0].hr_avg is None and w2[0].intensity_zone == 2

    json_env = '{"data":[{"day":"2026-11-25","average_hrv":74,"rhr":47,"stress":22,"sport_type":"Natation","duration":40}]}'
    w3, h3 = normalize_tabular_records("OURA", json_env)
    assert len(w3) == 1 and w3[0].sport == "SWIMMING" and len(h3) == 1 and h3[0].rmssd_ms == 74.0


def test_empty_or_invalid_payload_raises_value_error() -> None:
    bad_inputs = ["", "\ufeff   ", "not,valid\nfoo,bar\n", "[]", '{"data": []}', "{broken", "date,sport,duration\n2026-02-31,Run,30\n"]
    for bad in bad_inputs:
        with pytest.raises(ValueError, match="Empty or invalid payload"):
            normalize_tabular_records("GARMIN", bad)


def test_sample_datasets_cover_all_8_providers_and_produce_overlaps() -> None:
    providers = ("STRAVA", "GARMIN", "APPLE_HEALTH", "WHOOP", "OURA", "POLAR", "COROS", "ZWIFT")
    datasets = {p: generate_sample_dataset(p) for p in providers}

    for p in ("STRAVA", "ZWIFT"):
        w_list, h_list = datasets[p]
        assert len(w_list) >= 3 and h_list == []
    for p in ("GARMIN", "APPLE_HEALTH", "WHOOP", "OURA", "POLAR", "COROS"):
        w_list, h_list = datasets[p]
        assert len(w_list) >= 2 and len(h_list) >= 5
        assert all("2026-11-19" <= h.date <= "2026-11-25" for h in h_list)

    g_w, g_h = datasets["GARMIN"]
    s_w, _ = datasets["STRAVA"]
    _, o_h = datasets["OURA"]
    _, w_h = datasets["WHOOP"]
    assert len({(w.date, w.sport) for w in g_w} & {(w.date, w.sport) for w in s_w}) >= 2
    assert {h.date for h in g_h} & {h.date for h in o_h} & {h.date for h in w_h}

    with pytest.raises(ValueError):
        generate_sample_dataset("FITBIT")
