import sqlite3
from contextlib import closing
from datetime import date, timedelta
from pathlib import Path
from src.infrastructure.persistence.sqlite.schema import initialize_sqlite_schema

_DEFAULT_HABITS: tuple[tuple[str, str, str, float], ...] = (
    ("hab-hydration", "Hydratation 8 verres", "HYDRATION", 2.4),
    ("hab-magnesium", "Magnésium bisglycinate", "NUTRITION", 3.1),
    ("hab-mobility", "Mobilité 10 min", "RECOVERY", 2.8),
    ("hab-sleep", "Coucher avant 22h45", "SLEEP", 5.2),
)


class LifestyleRepository:
    def __init__(self, db_path: Path, athlete_id: str = "default") -> None:
        self._db_path = db_path
        self._athlete_id = athlete_id
        initialize_sqlite_schema(db_path)

    def ensure_defaults(self, today: date | None = None) -> None:
        d = today or date.today()
        with closing(sqlite3.connect(self._db_path)) as conn:
            with conn:
                for hid, label, cat, delta in _DEFAULT_HABITS:
                    conn.execute(
                        "INSERT OR IGNORE INTO daily_habits (habit_id, athlete_id, label, category, base_hrv_delta_ms) "
                        "VALUES (?, ?, ?, ?, ?)",
                        (hid, self._athlete_id, label, cat, delta),
                    )
                for offset in range(13, 0, -1):
                    day = (d - timedelta(days=offset)).isoformat()
                    for hid, _, _, _ in _DEFAULT_HABITS:
                        done = 1 if (offset + len(hid)) % 3 != 0 else 0
                        conn.execute(
                            "INSERT OR IGNORE INTO habit_checkins (athlete_id, habit_id, date, completed) VALUES (?, ?, ?, ?)",
                            (self._athlete_id, hid, day, done),
                        )
                conn.execute(
                    "INSERT OR IGNORE INTO nutrition_logs (athlete_id, date, protein_g, carbs_g, hydration_glasses) "
                    "VALUES (?, ?, 212, 340, 6)",
                    (self._athlete_id, d.isoformat()),
                )

    def list_habits_with_checkins(self) -> tuple[list[dict[str, object]], dict[str, dict[str, int]]]:
        with closing(sqlite3.connect(self._db_path)) as conn:
            habits = conn.execute(
                "SELECT habit_id, label, category, base_hrv_delta_ms FROM daily_habits WHERE athlete_id = ?",
                (self._athlete_id,),
            ).fetchall()
            checkins = conn.execute(
                "SELECT habit_id, date, completed FROM habit_checkins WHERE athlete_id = ?",
                (self._athlete_id,),
            ).fetchall()
        by_habit: dict[str, dict[str, int]] = {}
        for hid, d_str, comp in checkins:
            by_habit.setdefault(str(hid), {})[str(d_str)] = int(comp)
        out = [
            {"habitId": str(r[0]), "label": str(r[1]), "category": str(r[2]), "baseDelta": float(r[3])}
            for r in habits
        ]
        return out, by_habit

    def set_habit_checkin(self, habit_id: str, day_iso: str, completed: bool) -> None:
        with closing(sqlite3.connect(self._db_path)) as conn:
            with conn:
                conn.execute(
                    "INSERT INTO habit_checkins (athlete_id, habit_id, date, completed) VALUES (?, ?, ?, ?) "
                    "ON CONFLICT(athlete_id, habit_id, date) DO UPDATE SET completed=excluded.completed",
                    (self._athlete_id, habit_id, day_iso, 1 if completed else 0),
                )

    def get_nutrition(self, day_iso: str) -> dict[str, int]:
        with closing(sqlite3.connect(self._db_path)) as conn:
            row = conn.execute(
                "SELECT protein_g, carbs_g, hydration_glasses FROM nutrition_logs WHERE athlete_id = ? AND date = ?",
                (self._athlete_id, day_iso),
            ).fetchone()
        if not row:
            return {"proteinGrams": 180, "carbsGrams": 290, "hydrationGlasses": 5}
        return {"proteinGrams": int(row[0]), "carbsGrams": int(row[1]), "hydrationGlasses": int(row[2])}

    def update_hydration(self, day_iso: str, glasses: int) -> dict[str, int]:
        clamped = max(0, min(12, glasses))
        with closing(sqlite3.connect(self._db_path)) as conn:
            with conn:
                conn.execute(
                    "INSERT INTO nutrition_logs (athlete_id, date, protein_g, carbs_g, hydration_glasses) VALUES (?, ?, 212, 340, ?) "
                    "ON CONFLICT(athlete_id, date) DO UPDATE SET hydration_glasses=excluded.hydration_glasses",
                    (self._athlete_id, day_iso, clamped),
                )
        return self.get_nutrition(day_iso)

    def list_hrv_by_date(self) -> dict[str, float]:
        with closing(sqlite3.connect(self._db_path)) as conn:
            rows = conn.execute(
                "SELECT date, AVG(rmssd_ms) FROM raw_hrv_readings WHERE athlete_id = ? GROUP BY date",
                (self._athlete_id,),
            ).fetchall()
        return {str(r[0]): float(r[1]) for r in rows}
