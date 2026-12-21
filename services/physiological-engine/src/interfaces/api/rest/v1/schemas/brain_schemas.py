from pydantic import BaseModel


class CreateBrainNoteRequest(BaseModel):
    content: str


class BrainQueryRequest(BaseModel):
    query: str
