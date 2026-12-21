import os
from pathlib import Path
from fastapi import APIRouter, HTTPException

from src.application.training_plan.manage_race_plan import (
    get_race_plan_overview,
    toggle_session_step,
    update_tested_zones,
)
from src.infrastructure.connectors.sample.demo_os_seeder import seed_demo_athlete_os
from src.infrastructure.persistence.sqlite.race_plan_repository import RacePlanRepository
from src.interfaces.api.rest.v1.schemas.race_plan_schemas import (
    ToggleSessionStepRequest,
    UpdateTestedZonesRequest,
)

router = APIRouter()
_SERVICE_ROOT = Path(__file__).resolve().parents[5]


def _get_db_path() -> Path:
    raw_path = os.environ.get("BIOTWIN_DB_PATH")
    return Path(raw_path) if raw_path else (_SERVICE_ROOT / "data" / "biotwin.db")


@router.get("/api/v1/race-plan")
def get_race_plan() -> dict[str, object]:
    return get_race_plan_overview(RacePlanRepository(_get_db_path()))


@router.put("/api/v1/race-plan/zones")
def put_race_plan_zones(payload: UpdateTestedZonesRequest) -> dict[str, object]:
    try:
        return update_tested_zones(
            RacePlanRepository(_get_db_path()),
            payload.ftpWatts,
            payload.thresholdPaceLabel,
            payload.thresholdHrBpm,
            payload.cssSwimLabel,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc


@router.patch("/api/v1/race-plan/sessions/{session_id}/steps")
def patch_session_step(session_id: str, payload: ToggleSessionStepRequest) -> dict[str, object]:
    try:
        return toggle_session_step(
            RacePlanRepository(_get_db_path()),
            session_id,
            payload.stepNumber,
            payload.completed,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc


@router.post("/api/v1/os/seed-demo")
def post_seed_demo() -> dict[str, object]:
    return seed_demo_athlete_os(_get_db_path())
