import sqlite3
import uuid
from contextlib import closing
from datetime import datetime, timezone
from pathlib import Path
from src.infrastructure.persistence.sqlite.schema import initialize_sqlite_schema


class BrainRepository:
    def __init__(self, db_path: Path, athlete_id: str = "default") -> None:
        self._db_path = db_path
        self._athlete_id = athlete_id
        initialize_sqlite_schema(db_path)

    def ensure_default_notes(self) -> None:
        with closing(sqlite3.connect(self._db_path)) as conn:
            count = conn.execute("SELECT COUNT(*) FROM brain_notes WHERE athlete_id = ?", (self._athlete_id,)).fetchone()[0]
            if count == 0:
                now = datetime.now(timezone.utc).isoformat()
                with conn:
                    conn.execute(
                        "INSERT INTO brain_notes (id, athlete_id, content, created_at) VALUES (?, ?, ?, ?)",
                        ("note-seed-1", self._athlete_id, "Excellente tolérance aux glucides à 75 g/h sur la sortie longue vélo.", now),
                    )
                    conn.execute(
                        "INSERT INTO brain_notes (id, athlete_id, content, created_at) VALUES (?, ?, ?, ?)",
                        ("note-seed-2", self._athlete_id, "Coucher avant 22h45 fait remonter ma VFC rMSSD de +5 ms le lendemain.", now),
                    )

    def list_notes(self) -> list[dict[str, object]]:
        with closing(sqlite3.connect(self._db_path)) as conn:
            rows = conn.execute(
                "SELECT id, content, created_at FROM brain_notes WHERE athlete_id = ? ORDER BY created_at DESC",
                (self._athlete_id,),
            ).fetchall()
        return [{"id": str(r[0]), "content": str(r[1]), "createdAt": str(r[2])} for r in rows]

    def add_note(self, content: str) -> dict[str, object]:
        clean = content.strip()
        if not clean:
            raise ValueError("La note ne peut pas être vide.")
        note_id = f"note-{uuid.uuid4().hex[:8]}"
        now = datetime.now(timezone.utc).isoformat()
        with closing(sqlite3.connect(self._db_path)) as conn:
            with conn:
                conn.execute(
                    "INSERT INTO brain_notes (id, athlete_id, content, created_at) VALUES (?, ?, ?, ?)",
                    (note_id, self._athlete_id, clean, now),
                )
        return {"id": note_id, "content": clean, "createdAt": now}
