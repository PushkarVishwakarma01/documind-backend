from pydantic import BaseModel


class IngestRequest(BaseModel):
    document_id: str
    text: str


class IngestResponse(BaseModel):
    document_id: str
    chunks_created: int


class QueryRequest(BaseModel):
    question: str
    document_ids: list[str]
    top_k: int = 5


class SourceChunk(BaseModel):
    document_id: str
    chunk_text: str
    similarity: float


class QueryResponse(BaseModel):
    answer: str
    sources: list[SourceChunk]


class DeleteResponse(BaseModel):
    document_id: str
    chunks_deleted: int
