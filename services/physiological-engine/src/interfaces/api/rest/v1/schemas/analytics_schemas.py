from pydantic import BaseModel


class AnalyticsProResponse(BaseModel):
    generatedAt: str
    pmcSeries: list[dict[str, object]]
    workloadRatios: dict[str, object]
    racePredictions: list[dict[str, object]]
    radarAxes: list[dict[str, object]]
    dewPointRegression: dict[str, object]
    windRose: list[dict[str, object]]
    weatherWindows: list[dict[str, object]]
    calendarHeatmap90d: list[dict[str, object]]
    doseResponse: list[dict[str, object]]
    healthBento: dict[str, object]
    anatomicalLoad: dict[str, object]
