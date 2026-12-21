from pydantic import BaseModel


class UpdateTestedZonesRequest(BaseModel):
    ftpWatts: int
    thresholdPaceLabel: str
    thresholdHrBpm: int
    cssSwimLabel: str


class ToggleSessionStepRequest(BaseModel):
    stepNumber: int
    completed: bool
