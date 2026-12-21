import os
from datetime import date
from pathlib import Path
from fastapi import APIRouter

from src.application.lifestyle.manage_lifestyle import get_lifestyle_overview
from src.infrastructure.persistence.sqlite.lifestyle_repository import LifestyleRepository
from src.infrastructure.persistence.sqlite.sqlite_biotwin_repository import SqliteBioTwinRepository
from src.interfaces.api.rest.v1.schemas.lifestyle_schemas import (
    ToggleHabitRequest,
    UpdateHydrationRequest,
)

router = APIRouter()
_SERVICE_ROOT = Path(__file__).resolve().parents[5]


def _get_db_path() -> Path:
    raw = os.environ.get("BIOTWIN_DB_PATH")
    return Path(raw) if raw else (_SERVICE_ROOT / "data" / "biotwin.db")


@router.get("/api/v1/lifestyle")
def get_lifestyle() -> dict[str, object]:
    db = _get_db_path()
    return get_lifestyle_overview(LifestyleRepository(db), SqliteBioTwinRepository(db))


@router.post("/api/v1/lifestyle/habits/toggle")
def post_toggle_habit(payload: ToggleHabitRequest) -> dict[str, object]:
    db = _get_db_path()
    repo = LifestyleRepository(db)
    repo.ensure_defaults()
    repo.set_habit_checkin(payload.habitId, date.today().isoformat(), payload.completed)
    return get_lifestyle_overview(repo, SqliteBioTwinRepository(db))


@router.put("/api/v1/lifestyle/hydration")
def put_hydration(payload: UpdateHydrationRequest) -> dict[str, object]:
    db = _get_db_path()
    repo = LifestyleRepository(db)
    repo.ensure_defaults()
    repo.update_hydration(date.today().isoformat(), payload.glasses)
    return get_lifestyle_overview(repo, SqliteBioTwinRepository(db))
