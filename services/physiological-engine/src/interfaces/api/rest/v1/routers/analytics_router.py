import os
from pathlib import Path
from fastapi import APIRouter

from src.application.analytics.get_endurance_analytics import get_endurance_analytics
from src.infrastructure.persistence.sqlite.sqlite_biotwin_repository import SqliteBioTwinRepository
from src.interfaces.api.rest.v1.schemas.analytics_schemas import AnalyticsProResponse

router = APIRouter()
_SERVICE_ROOT = Path(__file__).resolve().parents[5]


def _get_repository() -> SqliteBioTwinRepository:
    raw_path = os.environ.get("BIOTWIN_DB_PATH")
    db_path = Path(raw_path) if raw_path else (_SERVICE_ROOT / "data" / "biotwin.db")
    return SqliteBioTwinRepository(db_path)


@router.get("/api/v1/analytics/pro", response_model=AnalyticsProResponse)
def get_analytics_pro() -> dict[str, object]:
    return get_endurance_analytics(_get_repository())
