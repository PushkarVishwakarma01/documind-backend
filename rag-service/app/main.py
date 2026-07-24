from fastapi import Depends, FastAPI

from app.auth import verify_internal_key
from app.rag import answer_query, delete_document, ingest_document
from app.schemas import (
    DeleteResponse,
    IngestRequest,
    IngestResponse,
    QueryRequest,
    QueryResponse,
)

app = FastAPI(title="DocuMind RAG service")


@app.get("/health")
def health():
    # Deliberately no auth on this one — used for container/orchestration
    # health checks, not called by the frontend or a real user.
    return {"status": "ok"}


@app.post("/ingest", response_model=IngestResponse, dependencies=[Depends(verify_internal_key)])
def ingest(req: IngestRequest):
    chunks_created = ingest_document(req.document_id, req.text)
    return IngestResponse(document_id=req.document_id, chunks_created=chunks_created)


@app.delete(
    "/documents/{document_id}",
    response_model=DeleteResponse,
    dependencies=[Depends(verify_internal_key)],
)
def remove(document_id: str):
    return delete_document(document_id)


@app.post("/query", response_model=QueryResponse, dependencies=[Depends(verify_internal_key)])
def query(req: QueryRequest):
    return answer_query(req.question, req.document_ids, req.top_k)
