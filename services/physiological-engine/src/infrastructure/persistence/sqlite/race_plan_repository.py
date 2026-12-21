import json
import sqlite3
from contextlib import closing
from datetime import datetime, timezone
from pathlib import Path
from src.infrastructure.persistence.sqlite.schema import initialize_sqlite_schema


class RacePlanRepository:
    def __init__(self, db_path: Path, athlete_id: str = "default") -> None:
        self._db_path = db_path
        self._athlete_id = athlete_id
        initialize_sqlite_schema(db_path)

    def get_tested_zones(self) -> dict[str, object]:
        with closing(sqlite3.connect(self._db_path)) as conn:
            row = conn.execute(
                "SELECT ftp_watts, threshold_pace_label, threshold_hr_bpm, css_swim_label, updated_at "
                "FROM athlete_profiles WHERE athlete_id = ?",
                (self._athlete_id,),
            ).fetchone()
        if not row:
            return {
                "ftpWatts": 226,
                "thresholdPaceLabel": "4'12/km",
                "thresholdHrBpm": 167,
                "cssSwimLabel": "1'52/100m",
                "updatedAt": datetime.now(timezone.utc).isoformat(),
            }
        return {
            "ftpWatts": int(row[0]),
            "thresholdPaceLabel": str(row[1]),
            "thresholdHrBpm": int(row[2]),
            "cssSwimLabel": str(row[3]),
            "updatedAt": str(row[4]),
        }

    def save_tested_zones(self, ftp_watts: int, pace_label: str, hr_bpm: int, css_label: str) -> dict[str, object]:
        now = datetime.now(timezone.utc).isoformat()
        with closing(sqlite3.connect(self._db_path)) as conn:
            with conn:
                conn.execute(
                    "INSERT INTO athlete_profiles (athlete_id, display_name, ftp_watts, threshold_pace_label, "
                    "threshold_hr_bpm, css_swim_label, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?) "
                    "ON CONFLICT(athlete_id) DO UPDATE SET ftp_watts=excluded.ftp_watts, "
                    "threshold_pace_label=excluded.threshold_pace_label, threshold_hr_bpm=excluded.threshold_hr_bpm, "
                    "css_swim_label=excluded.css_swim_label, updated_at=excluded.updated_at",
                    (self._athlete_id, "Athlète BioTwin", ftp_watts, pace_label, hr_bpm, css_label, now),
                )
        return self.get_tested_zones()

    def ensure_goal(self, goal_id: str, goal_name: str, race_date: str, current_week: int, total_weeks: int) -> None:
        now = datetime.now(timezone.utc).isoformat()
        with closing(sqlite3.connect(self._db_path)) as conn:
            with conn:
                conn.execute(
                    "INSERT OR IGNORE INTO race_goals (goal_id, athlete_id, goal_name, race_date, "
                    "current_week, total_weeks, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
                    (goal_id, self._athlete_id, goal_name, race_date, current_week, total_weeks, now),
                )

    def get_goal(self) -> dict[str, object] | None:
        with closing(sqlite3.connect(self._db_path)) as conn:
            row = conn.execute(
                "SELECT goal_id, goal_name, race_date, current_week, total_weeks FROM race_goals "
                "WHERE athlete_id = ? LIMIT 1",
                (self._athlete_id,),
            ).fetchone()
        if not row:
            return None
        return {
            "goalId": str(row[0]), "goalName": str(row[1]),
            "raceDate": str(row[2]), "currentWeek": int(row[3]), "totalWeeks": int(row[4]),
        }

    def upsert_sessions_ignore(self, sessions: list[dict[str, object]]) -> None:
        with closing(sqlite3.connect(self._db_path)) as conn:
            with conn:
                for s in sessions:
                    conn.execute(
                        "INSERT OR IGNORE INTO planned_sessions (id, athlete_id, week_number, weekday_index, "
                        "weekday_label, sport, title, subtitle, duration_min, target_pace_label, planned_trimp, "
                        "status, steps_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                        (
                            str(s["id"]), self._athlete_id, int(s["weekNumber"]), int(s["weekdayIndex"]),  # type: ignore[arg-type]
                            str(s["weekdayLabel"]), str(s["sport"]), str(s["title"]), str(s["subtitle"]),
                            int(s["durationMin"]), str(s["targetPaceLabel"]), float(s["plannedTrimp"]),  # type: ignore[arg-type]
                            str(s["status"]), json.dumps(s["steps"]),
                        ),
                    )

    def list_sessions(self) -> list[dict[str, object]]:
        with closing(sqlite3.connect(self._db_path)) as conn:
            rows = conn.execute(
                "SELECT id, week_number, weekday_index, weekday_label, sport, title, subtitle, "
                "duration_min, target_pace_label, planned_trimp, status, steps_json "
                "FROM planned_sessions WHERE athlete_id = ? ORDER BY weekday_index ASC",
                (self._athlete_id,),
            ).fetchall()
        return [
            {
                "id": str(r[0]), "weekNumber": int(r[1]), "weekdayIndex": int(r[2]),
                "weekdayLabel": str(r[3]), "sport": str(r[4]), "title": str(r[5]),
                "subtitle": str(r[6]), "durationMin": int(r[7]), "targetPaceLabel": str(r[8]),
                "plannedTrimp": float(r[9]), "status": str(r[10]), "steps": json.loads(str(r[11])),
            }
            for r in rows
        ]

    def update_session_steps(self, session_id: str, steps: list[dict[str, object]], status: str) -> dict[str, object] | None:
        with closing(sqlite3.connect(self._db_path)) as conn:
            with conn:
                conn.execute(
                    "UPDATE planned_sessions SET steps_json = ?, status = ? WHERE athlete_id = ? AND id = ?",
                    (json.dumps(steps), status, self._athlete_id, session_id),
                )
        matches = [s for s in self.list_sessions() if s["id"] == session_id]
        return matches[0] if matches else None
