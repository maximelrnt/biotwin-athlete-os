import os
from pathlib import Path
from fastapi import APIRouter, HTTPException

from src.application.brain.manage_athlete_brain import (
    create_brain_note,
    get_athlete_brain,
    run_brain_query,
)
from src.interfaces.api.rest.v1.schemas.brain_schemas import (
    BrainQueryRequest,
    CreateBrainNoteRequest,
)

router = APIRouter()
_SERVICE_ROOT = Path(__file__).resolve().parents[5]


def _get_db_path() -> Path:
    raw = os.environ.get("BIOTWIN_DB_PATH")
    return Path(raw) if raw else (_SERVICE_ROOT / "data" / "biotwin.db")


@router.get("/api/v1/brain")
def get_brain() -> dict[str, object]:
    return get_athlete_brain(_get_db_path())


@router.post("/api/v1/brain/notes")
def post_brain_note(payload: CreateBrainNoteRequest) -> dict[str, object]:
    try:
        return create_brain_note(_get_db_path(), payload.content)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc


@router.post("/api/v1/brain/query")
def post_brain_query(payload: BrainQueryRequest) -> dict[str, object]:
    return run_brain_query(_get_db_path(), payload.query)
