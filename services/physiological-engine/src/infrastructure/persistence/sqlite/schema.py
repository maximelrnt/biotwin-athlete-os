import sqlite3
from contextlib import closing
from pathlib import Path

_CORE_TABLES = (
    """
    CREATE TABLE IF NOT EXISTS provider_connections (
        athlete_id TEXT NOT NULL, provider TEXT NOT NULL, status TEXT NOT NULL,
        method TEXT NOT NULL, last_synced_at TEXT NOT NULL, account_label TEXT,
        PRIMARY KEY (athlete_id, provider)
    )
    """,
    """
    CREATE TABLE IF NOT EXISTS raw_workouts (
        id TEXT PRIMARY KEY, athlete_id TEXT NOT NULL, provider TEXT NOT NULL,
        external_id TEXT NOT NULL, date TEXT NOT NULL, start_time_utc TEXT,
        sport TEXT NOT NULL, duration_min REAL NOT NULL, hr_avg REAL,
        intensity_zone INTEGER NOT NULL, trimp_score REAL NOT NULL,
        title TEXT NOT NULL, ingested_at TEXT NOT NULL,
        UNIQUE(athlete_id, provider, external_id)
    )
    """,
    "CREATE INDEX IF NOT EXISTS idx_raw_workouts_athlete_date ON raw_workouts(athlete_id, date)",
    """
    CREATE TABLE IF NOT EXISTS raw_hrv_readings (
        id TEXT PRIMARY KEY, athlete_id TEXT NOT NULL, provider TEXT NOT NULL,
        external_id TEXT NOT NULL, date TEXT NOT NULL, timestamp_utc TEXT NOT NULL,
        rmssd_ms REAL NOT NULL, sdnn_ms REAL NOT NULL, resting_hr_bpm REAL NOT NULL,
        stress_score REAL NOT NULL, ingested_at TEXT NOT NULL,
        UNIQUE(athlete_id, provider, external_id)
    )
    """,
    "CREATE INDEX IF NOT EXISTS idx_raw_hrv_athlete_date ON raw_hrv_readings(athlete_id, date)",
    """
    CREATE TABLE IF NOT EXISTS fusion_preferences (
        athlete_id TEXT PRIMARY KEY, hrv_priority_json TEXT NOT NULL,
        workout_priority_json TEXT NOT NULL, updated_at TEXT NOT NULL
    )
    """,
    """
    CREATE TABLE IF NOT EXISTS fusion_overrides (
        athlete_id TEXT NOT NULL, conflict_key TEXT NOT NULL, strategy TEXT NOT NULL,
        preferred_provider TEXT, updated_at TEXT NOT NULL,
        PRIMARY KEY (athlete_id, conflict_key)
    )
    """,
)

_OS_V2_TABLES = (
    """
    CREATE TABLE IF NOT EXISTS athlete_profiles (
        athlete_id TEXT PRIMARY KEY, display_name TEXT NOT NULL,
        ftp_watts INTEGER NOT NULL, threshold_pace_label TEXT NOT NULL,
        threshold_hr_bpm INTEGER NOT NULL, css_swim_label TEXT NOT NULL,
        updated_at TEXT NOT NULL
    )
    """,
    """
    CREATE TABLE IF NOT EXISTS race_goals (
        goal_id TEXT PRIMARY KEY, athlete_id TEXT NOT NULL, goal_name TEXT NOT NULL,
        race_date TEXT NOT NULL, current_week INTEGER NOT NULL, total_weeks INTEGER NOT NULL,
        updated_at TEXT NOT NULL
    )
    """,
    """
    CREATE TABLE IF NOT EXISTS planned_sessions (
        id TEXT PRIMARY KEY, athlete_id TEXT NOT NULL, week_number INTEGER NOT NULL,
        weekday_index INTEGER NOT NULL, weekday_label TEXT NOT NULL, sport TEXT NOT NULL,
        title TEXT NOT NULL, subtitle TEXT NOT NULL, duration_min INTEGER NOT NULL,
        target_pace_label TEXT NOT NULL, planned_trimp REAL NOT NULL,
        status TEXT NOT NULL, steps_json TEXT NOT NULL
    )
    """,
    """
    CREATE TABLE IF NOT EXISTS sleep_and_environment_logs (
        athlete_id TEXT NOT NULL, date TEXT NOT NULL, sleep_hours REAL NOT NULL,
        dew_point_c REAL NOT NULL, wind_kmh REAL NOT NULL,
        PRIMARY KEY (athlete_id, date)
    )
    """,
    """
    CREATE TABLE IF NOT EXISTS daily_habits (
        habit_id TEXT PRIMARY KEY, athlete_id TEXT NOT NULL,
        label TEXT NOT NULL, category TEXT NOT NULL, base_hrv_delta_ms REAL NOT NULL
    )
    """,
    """
    CREATE TABLE IF NOT EXISTS habit_checkins (
        athlete_id TEXT NOT NULL, habit_id TEXT NOT NULL, date TEXT NOT NULL,
        completed INTEGER NOT NULL, PRIMARY KEY (athlete_id, habit_id, date)
    )
    """,
    """
    CREATE TABLE IF NOT EXISTS nutrition_logs (
        athlete_id TEXT NOT NULL, date TEXT NOT NULL, protein_g INTEGER NOT NULL,
        carbs_g INTEGER NOT NULL, hydration_glasses INTEGER NOT NULL,
        PRIMARY KEY (athlete_id, date)
    )
    """,
    "CREATE TABLE IF NOT EXISTS brain_notes (id TEXT PRIMARY KEY, athlete_id TEXT NOT NULL, content TEXT NOT NULL, created_at TEXT NOT NULL)",
)


def initialize_sqlite_schema(db_path: Path) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with closing(sqlite3.connect(db_path)) as conn:
        conn.execute("PRAGMA journal_mode=WAL;")
        with conn:
            for statement in (*_CORE_TABLES, *_OS_V2_TABLES):
                conn.execute(statement)
