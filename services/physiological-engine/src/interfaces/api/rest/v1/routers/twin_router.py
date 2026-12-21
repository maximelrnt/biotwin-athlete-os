import os
from pathlib import Path
from fastapi import APIRouter, HTTPException

from src.application.connections.disconnect_provider import disconnect_provider
from src.application.connections.ingest_provider_data import ingest_provider_data
from src.application.fusion.save_fusion_override import save_fusion_override
from src.application.fusion.save_fusion_preferences import save_fusion_preferences
from src.application.twin.build_twin_snapshot import build_twin_snapshot
from src.infrastructure.persistence.sqlite.sqlite_biotwin_repository import SqliteBioTwinRepository
from src.interfaces.api.rest.v1.schemas.twin_requests import (
    IngestConnectionRequest,
    SetFusionOverrideRequest,
    UpdateFusionPreferencesRequest,
)

router = APIRouter()
_SERVICE_ROOT = Path(__file__).resolve().parents[5]


def _get_repository() -> SqliteBioTwinRepository:
    raw_path = os.environ.get("BIOTWIN_DB_PATH")
    db_path = Path(raw_path) if raw_path else (_SERVICE_ROOT / "data" / "biotwin.db")
    return SqliteBioTwinRepository(db_path)


@router.get("/api/v1/twin/snapshot")
def get_twin_snapshot() -> dict[str, object]:
    return build_twin_snapshot(_get_repository())


@router.post("/api/v1/connections/{provider}/ingest")
def post_provider_ingest(provider: str, payload: IngestConnectionRequest) -> dict[str, object]:
    try:
        return ingest_provider_data(
            repo=_get_repository(),
            provider=provider,
            method=payload.method,
            api_token=payload.apiToken,
            remote_url=payload.remoteUrl,
            csv_content=payload.csvContent,
            account_label=payload.accountLabel,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc


@router.delete("/api/v1/connections/{provider}")
def delete_provider_connection(provider: str) -> dict[str, object]:
    try:
        return disconnect_provider(_get_repository(), provider)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc


@router.put("/api/v1/fusion/preferences")
def put_fusion_preferences(payload: UpdateFusionPreferencesRequest) -> dict[str, object]:
    try:
        return save_fusion_preferences(
            _get_repository(), payload.hrvPriorityOrder, payload.workoutPriorityOrder
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc


@router.put("/api/v1/fusion/overrides")
def put_fusion_override(payload: SetFusionOverrideRequest) -> dict[str, object]:
    try:
        return save_fusion_override(
            _get_repository(),
            payload.conflictKey,
            payload.strategy,
            payload.preferredProvider,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
