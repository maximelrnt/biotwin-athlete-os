from pydantic import BaseModel, ConfigDict


class IngestConnectionRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    method: str
    apiToken: str | None = None
    remoteUrl: str | None = None
    csvContent: str | None = None
    accountLabel: str | None = None


class UpdateFusionPreferencesRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    hrvPriorityOrder: list[str]
    workoutPriorityOrder: list[str]


class SetFusionOverrideRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    conflictKey: str
    strategy: str
    preferredProvider: str | None = None
