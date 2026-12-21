import sqlite3
from contextlib import closing
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from src.domain.training_plan.periodization_builder import build_default_week_sessions
from src.infrastructure.persistence.sqlite.race_plan_repository import RacePlanRepository
from src.infrastructure.persistence.sqlite.schema import initialize_sqlite_schema


def seed_demo_athlete_os(db_path: Path, athlete_id: str = "default") -> dict[str, object]:
    """Idempotently seed a 42-day Triathlon 70.3 athlete profile without overwriting custom imports."""
    initialize_sqlite_schema(db_path)
    now = datetime.now(timezone.utc).isoformat()
    today = date.today()
    workouts_added = 0
    hrv_added = 0

    with closing(sqlite3.connect(db_path)) as conn:
        with conn:
            for prov, label in (("GARMIN", "Garmin Forerunner 965"), ("STRAVA", "Strava Demo 70.3"), ("OURA", "Oura Ring Gen 3")):
                conn.execute(
                    "INSERT OR IGNORE INTO provider_connections (athlete_id, provider, status, method, last_synced_at, account_label) "
                    "VALUES (?, ?, 'CONNECTED', 'SAMPLE', ?, ?)",
                    (athlete_id, prov, now, label),
                )

            for offset in range(41, -1, -1):
                day = (today - timedelta(days=offset)).isoformat()
                mod = offset % 7
                if mod == 6:
                    sport, dur, hr, zone, trimp, title = ("STRENGTH", 40.0, 118.0, 2, 34.0, "Mobilité & Gainage")
                elif mod in (1, 4):
                    sport, dur, hr, zone, trimp, title = ("RUNNING", 62.0, 158.0, 4, 108.0, "Seuil CAP / Fartlek")
                elif mod in (2, 5):
                    sport, dur, hr, zone, trimp, title = ("CYCLING", 110.0, 146.0, 3, 142.0, "Endurance Vélo Aero")
                else:
                    sport, dur, hr, zone, trimp, title = ("SWIMMING", 50.0, 142.0, 3, 64.0, "Natation 2500m CSS")

                cur = conn.execute(
                    "INSERT OR IGNORE INTO raw_workouts (id, athlete_id, provider, external_id, date, start_time_utc, "
                    "sport, duration_min, hr_avg, intensity_zone, trimp_score, title, ingested_at) "
                    "VALUES (?, ?, 'GARMIN', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                    (f"demo-w-{day}", athlete_id, f"demo-garmin-w-{day}", day, f"{day}T07:00:00Z", sport, dur, hr, zone, trimp, title, now),
                )
                workouts_added += cur.rowcount

                rmssd = round(64.0 + ((offset * 5) % 14) - (4.0 if mod == 5 else 0.0), 1)
                rhr = round(49.0 + (offset % 5) * 0.8, 1)
                stress = round(28.0 + ((offset * 7) % 28), 1)
                cur_h = conn.execute(
                    "INSERT OR IGNORE INTO raw_hrv_readings (id, athlete_id, provider, external_id, date, timestamp_utc, "
                    "rmssd_ms, sdnn_ms, resting_hr_bpm, stress_score, ingested_at) "
                    "VALUES (?, ?, 'OURA', ?, ?, ?, ?, ?, ?, ?, ?)",
                    (f"demo-h-{day}", athlete_id, f"demo-oura-h-{day}", day, f"{day}T06:30:00Z", rmssd, round(rmssd * 1.18, 1), rhr, stress, now),
                )
                hrv_added += cur_h.rowcount

                if offset in (0, 1, 2):
                    conn.execute(
                        "INSERT OR IGNORE INTO raw_workouts (id, athlete_id, provider, external_id, date, start_time_utc, "
                        "sport, duration_min, hr_avg, intensity_zone, trimp_score, title, ingested_at) "
                        "VALUES (?, ?, 'STRAVA', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                        (f"demo-str-{day}", athlete_id, f"demo-strava-dup-{day}", day, f"{day}T07:02:00Z", sport, dur + 2, hr - 1, zone, trimp + 3, f"{title} (Strava)", now),
                    )

    plan_repo = RacePlanRepository(db_path, athlete_id=athlete_id)
    plan_repo.ensure_goal("goal-70-3", "Sub-5:00 · Triathlon 70.3", (today + timedelta(weeks=20)).isoformat(), 7, 27)
    plan_repo.upsert_sessions_ignore(build_default_week_sessions(7))
    sessions = plan_repo.list_sessions()

    return {
        "seeded": True,
        "workoutsAdded": workouts_added,
        "hrvAdded": hrv_added,
        "sessionsTotal": len(sessions),
        "message": f"Profil démo 70.3 synchronisé ({workouts_added} séances ajoutées, {hrv_added} VFC ajoutées).",
    }
