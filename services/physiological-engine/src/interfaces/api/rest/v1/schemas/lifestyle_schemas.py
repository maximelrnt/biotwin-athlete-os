from pydantic import BaseModel


class ToggleHabitRequest(BaseModel):
    habitId: str
    completed: bool


class UpdateHydrationRequest(BaseModel):
    glasses: int
