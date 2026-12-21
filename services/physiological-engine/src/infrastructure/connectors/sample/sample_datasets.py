from src.domain.fusion.models.raw_records import RawHrvRecord, RawWorkoutRecord
from src.infrastructure.connectors.normalizers.trimp_estimator import compute_workout_trimp


def generate_sample_dataset(provider: str) -> tuple[list[RawWorkoutRecord], list[RawHrvRecord]]:
    key = provider.strip().upper()
    dates = ("2026-11-19", "2026-11-20", "2026-11-21", "2026-11-22", "2026-11-23", "2026-11-24", "2026-11-25")

    workout_specs: dict[str, tuple[tuple[str, str, str, float, float | None, int, str, str], ...]] = {
        "GARMIN": (
            ("gar-w1", "2026-11-20", "RUNNING", 52.0, 154.0, 3, "Seuil lactique matin", "2026-11-20T07:15:00Z"),
            ("gar-w2", "2026-11-22", "CYCLING", 95.0, 146.0, 2, "Endurance fondamentale vélo", "2026-11-22T09:00:00Z"),
            ("gar-w3", "2026-11-24", "RUNNING", 48.0, 161.0, 4, "VMA 10x400m piste", "2026-11-24T17:30:00Z"),
            ("gar-w4", "2026-11-25", "SWIMMING", 40.0, 138.0, 2, "Natation récupération", "2026-11-25T12:00:00Z"),
        ),
        "STRAVA": (
            ("str-w1", "2026-11-20", "RUNNING", 50.5, 155.0, 3, "Morning Tempo Run", "2026-11-20T07:16:00Z"),
            ("str-w2", "2026-11-22", "CYCLING", 92.0, None, 2, "Sortie Gravel Dominicale", "2026-11-22T09:02:00Z"),
            ("str-w3", "2026-11-24", "RUNNING", 49.0, 162.0, 4, "Track Intervals 400m", "2026-11-24T17:31:00Z"),
        ),
        "APPLE_HEALTH": (
            ("aph-w1", "2026-11-21", "STRENGTH", 45.0, 128.0, 2, "Renforcement gainage & pliométrie", "2026-11-21T18:00:00Z"),
            ("aph-w2", "2026-11-24", "RUNNING", 47.5, 160.0, 4, "Course plein air Apple Watch", "2026-11-24T17:30:00Z"),
            ("aph-w3", "2026-11-25", "SWIMMING", 41.0, 136.0, 2, "Nage piscine 25m", "2026-11-25T12:01:00Z"),
        ),
        "WHOOP": (
            ("whp-w1", "2026-11-21", "STRENGTH", 46.0, 131.0, 2, "Functional Strength Strain", "2026-11-21T18:01:00Z"),
            ("whp-w2", "2026-11-23", "CYCLING", 60.0, 158.0, 3, "Sweetspot Indoor Strain", "2026-11-23T18:30:00Z"),
        ),
        "OURA": (
            ("our-w1", "2026-11-19", "RUNNING", 38.0, 140.0, 2, "Footing léger régénération", "2026-11-19T07:45:00Z"),
            ("our-w2", "2026-11-21", "STRENGTH", 44.0, 126.0, 2, "Mobilité & core training", "2026-11-21T18:02:00Z"),
        ),
        "POLAR": (
            ("pol-w1", "2026-11-20", "RUNNING", 51.5, 153.0, 3, "Tempo H10 Ceinture Thoracique", "2026-11-20T07:15:00Z"),
            ("pol-w2", "2026-11-23", "CYCLING", 58.0, 159.0, 3, "Ergomètre Zone 3", "2026-11-23T18:29:00Z"),
            ("pol-w3", "2026-11-25", "STRENGTH", 35.0, 124.0, 1, "Préparation physique générale", "2026-11-25T18:15:00Z"),
        ),
        "COROS": (
            ("cor-w1", "2026-11-19", "RUNNING", 40.0, 142.0, 2, "Footing aérobie EvoLab", "2026-11-19T07:44:00Z"),
            ("cor-w2", "2026-11-22", "RUNNING", 75.0, 151.0, 3, "Sortie Trail Vallonnée", "2026-11-22T10:30:00Z"),
            ("cor-w3", "2026-11-24", "RUNNING", 48.5, 161.0, 4, "Fractionné piste COROS Pace", "2026-11-24T17:30:00Z"),
        ),
        "ZWIFT": (
            ("zwf-w1", "2026-11-21", "CYCLING", 55.0, 164.0, 4, "Watopia Crit Race", "2026-11-21T19:00:00Z"),
            ("zwf-w2", "2026-11-23", "CYCLING", 61.0, 157.0, 3, "SST Workout 2x20min", "2026-11-23T18:30:00Z"),
            ("zwf-w3", "2026-11-25", "CYCLING", 45.0, 139.0, 2, "Coffee Ride Zone 2", "2026-11-25T07:30:00Z"),
        ),
    }

    if key not in workout_specs:
        raise ValueError(f"Unsupported sample provider: {provider}")

    hrv_profiles: dict[str, tuple[tuple[float, float, float], ...]] = {
        "OURA": ((72.0, 48.0, 21.0), (74.0, 47.0, 19.0), (66.0, 50.0, 29.0), (69.0, 49.0, 25.0), (63.0, 51.0, 34.0), (71.0, 48.0, 22.0), (76.0, 47.0, 18.0)),
        "WHOOP": ((70.0, 49.0, 24.0), (73.0, 48.0, 22.0), (64.0, 51.0, 33.0), (68.0, 50.0, 27.0), (61.0, 52.0, 38.0), (70.0, 49.0, 25.0), (75.0, 48.0, 20.0)),
        "GARMIN": ((68.0, 50.0, 26.0), (71.0, 49.0, 24.0), (62.0, 52.0, 35.0), (66.0, 50.0, 29.0), (59.0, 53.0, 41.0), (68.0, 50.0, 27.0), (73.0, 49.0, 22.0)),
        "POLAR": ((69.0, 49.0, 25.0), (72.0, 48.0, 23.0), (65.0, 51.0, 31.0), (67.0, 50.0, 28.0), (60.0, 52.0, 39.0), (69.0, 49.0, 26.0), (74.0, 48.0, 21.0)),
        "APPLE_HEALTH": ((65.0, 51.0, 28.0), (68.0, 50.0, 26.0), (61.0, 52.0, 36.0), (64.0, 51.0, 30.0), (58.0, 53.0, 42.0), (67.0, 50.0, 28.0)),
        "COROS": ((67.0, 50.0, 27.0), (70.0, 49.0, 25.0), (63.0, 51.0, 34.0), (65.0, 50.0, 30.0), (60.0, 52.0, 37.0), (71.0, 49.0, 24.0)),
    }

    workouts = [
        RawWorkoutRecord(
            key, ext_id, dt, sport, dur, hr, zone, compute_workout_trimp(dur, hr, zone), title.strip(), start_utc
        )
        for ext_id, dt, sport, dur, hr, zone, title, start_utc in workout_specs[key]
    ]

    profile = hrv_profiles.get(key, ())
    hrv_records = [
        RawHrvRecord(
            key,
            f"{key.lower()[:3]}-h{idx + 1}",
            dates[idx],
            f"{dates[idx]}T06:15:00Z",
            rmssd,
            round(rmssd * 1.25, 1),
            rhr,
            stress,
        )
        for idx, (rmssd, rhr, stress) in enumerate(profile)
    ]
    return workouts, hrv_records
