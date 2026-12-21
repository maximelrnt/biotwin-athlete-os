import json
import sqlite3
from contextlib import closing
from datetime import datetime, timezone
from pathlib import Path
from uuid import uuid4

from src.domain.connectors.provider_catalog import DEFAULT_HRV_PRIORITY, DEFAULT_WORKOUT_PRIORITY
from src.domain.fusion.models.raw_records import FusionOverride, RawHrvRecord, RawWorkoutRecord
from src.infrastructure.persistence.sqlite.schema import initialize_sqlite_schema


class SqliteBioTwinRepository:
    def __init__(self, db_path: Path) -> None:
        self._db_path = Path(db_path)
        initialize_sqlite_schema(self._db_path)

    @staticmethod
    def _utc_now() -> str:
        return datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")

    def upsert_connection(self, athlete_id: str, provider: str, method: str, account_label: str | None) -> None:
        sql = """
            INSERT INTO provider_connections (athlete_id, provider, status, method, last_synced_at, account_label)
            VALUES (?, ?, 'CONNECTED', ?, ?, ?)
            ON CONFLICT(athlete_id, provider) DO UPDATE SET
                status = 'CONNECTED', method = excluded.method,
                last_synced_at = excluded.last_synced_at, account_label = excluded.account_label
        """
        with closing(sqlite3.connect(self._db_path)) as conn, conn:
            conn.execute(sql, (athlete_id, provider, method, self._utc_now(), account_label))

    def upsert_raw_workouts(self, athlete_id: str, records: list[RawWorkoutRecord]) -> int:
        if not records:
            return 0
        now = self._utc_now()
        sql = """
            INSERT INTO raw_workouts (
                id, athlete_id, provider, external_id, date, start_time_utc,
                sport, duration_min, hr_avg, intensity_zone, trimp_score, title, ingested_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(athlete_id, provider, external_id) DO UPDATE SET
                date = excluded.date, start_time_utc = excluded.start_time_utc, sport = excluded.sport,
                duration_min = excluded.duration_min, hr_avg = excluded.hr_avg,
                intensity_zone = excluded.intensity_zone, trimp_score = excluded.trimp_score,
                title = excluded.title, ingested_at = excluded.ingested_at
        """
        rows = [(str(uuid4()), athlete_id, r.provider, r.external_id, r.date, r.start_time_utc,
                 r.sport, r.duration_min, r.hr_avg, r.intensity_zone, r.trimp_score, r.title, now) for r in records]
        with closing(sqlite3.connect(self._db_path)) as conn, conn:
            conn.executemany(sql, rows)
        return len(records)

    def upsert_raw_hrv(self, athlete_id: str, records: list[RawHrvRecord]) -> int:
        if not records:
            return 0
        now = self._utc_now()
        sql = """
            INSERT INTO raw_hrv_readings (
                id, athlete_id, provider, external_id, date, timestamp_utc,
                rmssd_ms, sdnn_ms, resting_hr_bpm, stress_score, ingested_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(athlete_id, provider, external_id) DO UPDATE SET
                date = excluded.date, timestamp_utc = excluded.timestamp_utc, rmssd_ms = excluded.rmssd_ms,
                sdnn_ms = excluded.sdnn_ms, resting_hr_bpm = excluded.resting_hr_bpm,
                stress_score = excluded.stress_score, ingested_at = excluded.ingested_at
        """
        rows = [(str(uuid4()), athlete_id, r.provider, r.external_id, r.date, r.timestamp_utc,
                 r.rmssd_ms, r.sdnn_ms, r.resting_hr_bpm, r.stress_score, now) for r in records]
        with closing(sqlite3.connect(self._db_path)) as conn, conn:
            conn.executemany(sql, rows)
        return len(records)

    def delete_provider_data(self, athlete_id: str, provider: str) -> None:
        with closing(sqlite3.connect(self._db_path)) as conn, conn:
            for table in ("provider_connections", "raw_workouts", "raw_hrv_readings"):
                conn.execute(f"DELETE FROM {table} WHERE athlete_id = ? AND provider = ?", (athlete_id, provider))

    def list_connections(self, athlete_id: str) -> list[dict[str, object]]:
        sql = "SELECT provider, status, method, last_synced_at, account_label FROM provider_connections WHERE athlete_id = ? ORDER BY provider"
        with closing(sqlite3.connect(self._db_path)) as conn:
            rows = conn.execute(sql, (athlete_id,)).fetchall()
        return [{"provider": r[0], "status": r[1], "method": r[2], "last_synced_at": r[3], "account_label": r[4]} for r in rows]

    def list_raw_workouts(self, athlete_id: str) -> list[RawWorkoutRecord]:
        sql = "SELECT provider, external_id, date, sport, duration_min, hr_avg, intensity_zone, trimp_score, title, start_time_utc FROM raw_workouts WHERE athlete_id = ? ORDER BY date, start_time_utc, external_id"
        with closing(sqlite3.connect(self._db_path)) as conn:
            rows = conn.execute(sql, (athlete_id,)).fetchall()
        return [RawWorkoutRecord(*r) for r in rows]

    def list_raw_hrv(self, athlete_id: str) -> list[RawHrvRecord]:
        sql = "SELECT provider, external_id, date, timestamp_utc, rmssd_ms, sdnn_ms, resting_hr_bpm, stress_score FROM raw_hrv_readings WHERE athlete_id = ? ORDER BY date, timestamp_utc, external_id"
        with closing(sqlite3.connect(self._db_path)) as conn:
            rows = conn.execute(sql, (athlete_id,)).fetchall()
        return [RawHrvRecord(*r) for r in rows]

    def get_preferences(self, athlete_id: str) -> tuple[list[str], list[str]]:
        with closing(sqlite3.connect(self._db_path)) as conn:
            row = conn.execute("SELECT hrv_priority_json, workout_priority_json FROM fusion_preferences WHERE athlete_id = ?", (athlete_id,)).fetchone()
        if row is None:
            return (list(DEFAULT_HRV_PRIORITY), list(DEFAULT_WORKOUT_PRIORITY))
        return (list(json.loads(row[0])), list(json.loads(row[1])))

    def save_preferences(self, athlete_id: str, hrv_order: list[str], workout_order: list[str]) -> None:
        sql = "INSERT INTO fusion_preferences (athlete_id, hrv_priority_json, workout_priority_json, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(athlete_id) DO UPDATE SET hrv_priority_json = excluded.hrv_priority_json, workout_priority_json = excluded.workout_priority_json, updated_at = excluded.updated_at"
        with closing(sqlite3.connect(self._db_path)) as conn, conn:
            conn.execute(sql, (athlete_id, json.dumps(hrv_order), json.dumps(workout_order), self._utc_now()))

    def get_overrides(self, athlete_id: str) -> dict[str, FusionOverride]:
        with closing(sqlite3.connect(self._db_path)) as conn:
            rows = conn.execute("SELECT conflict_key, strategy, preferred_provider FROM fusion_overrides WHERE athlete_id = ? ORDER BY conflict_key", (athlete_id,)).fetchall()
        return {r[0]: FusionOverride(conflict_key=r[0], strategy=r[1], preferred_provider=r[2]) for r in rows}

    def save_override(self, athlete_id: str, override: FusionOverride) -> None:
        sql = "INSERT INTO fusion_overrides (athlete_id, conflict_key, strategy, preferred_provider, updated_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(athlete_id, conflict_key) DO UPDATE SET strategy = excluded.strategy, preferred_provider = excluded.preferred_provider, updated_at = excluded.updated_at"
        with closing(sqlite3.connect(self._db_path)) as conn, conn:
            conn.execute(sql, (athlete_id, override.conflict_key, override.strategy, override.preferred_provider, self._utc_now()))
