import sqlite3
from contextlib import closing
from pathlib import Path

from src.domain.connectors.provider_catalog import DEFAULT_HRV_PRIORITY, DEFAULT_WORKOUT_PRIORITY
from src.domain.fusion.models.raw_records import FusionOverride, RawHrvRecord, RawWorkoutRecord
from src.domain.fusion.ports.biotwin_repository import BioTwinRepository
from src.infrastructure.persistence.sqlite.schema import initialize_sqlite_schema
from src.infrastructure.persistence.sqlite.sqlite_biotwin_repository import SqliteBioTwinRepository


def test_schema_wal_and_indexes_created_in_nested_dir(tmp_path: Path) -> None:
    db_path = tmp_path / "nested" / "dir" / "biotwin.db"
    initialize_sqlite_schema(db_path)
    assert db_path.exists()
    with closing(sqlite3.connect(db_path)) as conn:
        mode = conn.execute("PRAGMA journal_mode;").fetchone()[0]
        tables = {r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type='table';")}
        indexes = {r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type='index';")}
    assert mode.lower() == "wal"
    assert {"provider_connections", "raw_workouts", "raw_hrv_readings", "fusion_preferences", "fusion_overrides"} <= tables
    assert {"idx_raw_workouts_athlete_date", "idx_raw_hrv_athlete_date"} <= indexes


def test_idempotent_upsert_and_provider_disconnect(tmp_path: Path) -> None:
    repo = SqliteBioTwinRepository(tmp_path / "sub" / "test.db")
    assert isinstance(repo, BioTwinRepository)
    assert repo.upsert_raw_workouts("ath-1", []) == 0
    assert repo.upsert_raw_hrv("ath-1", []) == 0
    workout = RawWorkoutRecord("GARMIN", "ext-1", "2026-11-24", "RUNNING", 45.0, 150.0, 3, 81.0, "Footing")
    repo.upsert_connection("ath-1", "GARMIN", "CSV_UPLOAD", "Garmin CSV")
    repo.upsert_connection("ath-1", "OURA", "API_TOKEN", None)
    assert repo.upsert_raw_workouts("ath-1", [workout]) == 1
    updated = RawWorkoutRecord("GARMIN", "ext-1", "2026-11-24", "RUNNING", 47.0, None, 3, 84.0, "Footing Maj", "2026-11-24T07:00:00Z")
    assert repo.upsert_raw_workouts("ath-1", [updated]) == 1

    stored_workouts = repo.list_raw_workouts("ath-1")
    assert stored_workouts == [updated]

    conns = repo.list_connections("ath-1")
    assert len(conns) == 2
    garmin_conn = next(c for c in conns if c["provider"] == "GARMIN")
    assert set(garmin_conn.keys()) == {"provider", "status", "method", "last_synced_at", "account_label"}
    assert garmin_conn["status"] == "CONNECTED"
    assert garmin_conn["method"] == "CSV_UPLOAD"
    assert garmin_conn["account_label"] == "Garmin CSV"
    assert isinstance(garmin_conn["last_synced_at"], str) and "T" in garmin_conn["last_synced_at"]

    hrv_garmin = RawHrvRecord("GARMIN", "hg-1", "2026-11-24", "2026-11-24T06:00:00Z", 65.0, 80.0, 50.0, 28.0)
    hrv_oura = RawHrvRecord("OURA", "ho-1", "2026-11-24", "2026-11-24T06:15:00Z", 72.0, 88.0, 48.0, 20.0)
    assert repo.upsert_raw_hrv("ath-1", [hrv_garmin, hrv_oura]) == 2
    assert repo.upsert_raw_hrv("ath-1", [hrv_garmin]) == 1
    assert len(repo.list_raw_hrv("ath-1")) == 2

    repo.delete_provider_data("ath-1", "GARMIN")
    assert repo.list_raw_workouts("ath-1") == []
    assert repo.list_raw_hrv("ath-1") == [hrv_oura]
    assert [c["provider"] for c in repo.list_connections("ath-1")] == ["OURA"]


def test_athlete_partition_isolation_and_preferences(tmp_path: Path) -> None:
    repo = SqliteBioTwinRepository(tmp_path / "test.db")
    hrv = RawHrvRecord("OURA", "h-1", "2026-11-24", "2026-11-24T06:00:00Z", 71.0, 88.0, 48.0, 22.0)
    repo.upsert_raw_hrv("ath-1", [hrv])
    assert len(repo.list_raw_hrv("ath-2")) == 0
    assert repo.get_preferences("ath-2") == (list(DEFAULT_HRV_PRIORITY), list(DEFAULT_WORKOUT_PRIORITY))

    repo.save_preferences("ath-1", ["GARMIN", "OURA"], ["STRAVA", "GARMIN"])
    assert repo.get_preferences("ath-1") == (["GARMIN", "OURA"], ["STRAVA", "GARMIN"])
    repo.save_preferences("ath-1", ["OURA", "WHOOP"], ["GARMIN", "COROS"])
    assert repo.get_preferences("ath-1") == (["OURA", "WHOOP"], ["GARMIN", "COROS"])

    ov1 = FusionOverride("hrv:2026-11-24", "ENRICHED_MERGE", None)
    ov2 = FusionOverride("workout:2026-11-24:RUNNING:1", "PRIORITY_SOURCE", "GARMIN")
    repo.save_override("ath-1", ov1)
    repo.save_override("ath-1", ov2)
    repo.save_override("ath-1", FusionOverride("hrv:2026-11-24", "PRIORITY_SOURCE", "OURA"))
    overrides = repo.get_overrides("ath-1")
    assert overrides == {
        "hrv:2026-11-24": FusionOverride("hrv:2026-11-24", "PRIORITY_SOURCE", "OURA"),
        "workout:2026-11-24:RUNNING:1": ov2,
    }
    assert repo.get_overrides("ath-2") == {}
