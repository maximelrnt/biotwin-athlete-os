import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from src.domain.performance_banister.models.impulse_response import BanisterImpulseModel
from src.interfaces.api.rest.v1.routers.twin_router import router as twin_router
from src.interfaces.api.rest.v1.routers.analytics_router import router as analytics_router
from src.interfaces.api.rest.v1.routers.race_plan_router import router as race_plan_router
from src.interfaces.api.rest.v1.routers.lifestyle_router import router as lifestyle_router
from src.interfaces.api.rest.v1.routers.brain_router import router as brain_router

app = FastAPI(title="BioTwin Physiological Engine")
app.include_router(twin_router)
app.include_router(analytics_router)
app.include_router(race_plan_router)
app.include_router(lifestyle_router)
app.include_router(brain_router)

_raw_origins = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000")
_allowed_origins = [origin.strip() for origin in _raw_origins.split(",") if origin.strip()]
_allow_credentials = "*" not in _allowed_origins

app.add_middleware(
    CORSMiddleware,
    allow_origins=_allowed_origins,
    allow_credentials=_allow_credentials,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ReadinessRequest(BaseModel):
    trimp_history: list[float]


@app.get("/health")
def health_check():
    return {"status": "operational", "engine": "BioTwin Core"}


@app.post("/api/v1/readiness")
def compute_readiness(payload: ReadinessRequest):
    model = BanisterImpulseModel()
    score = model.compute_daily_readiness(payload.trimp_history)
    return {"readiness_score": round(score, 2)}
