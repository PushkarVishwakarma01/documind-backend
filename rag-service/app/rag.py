from app.chunking import chunk_text
from app.db import get_connection
from app.embeddings import embed, embed_many, generate_answer
from app.schemas import DeleteResponse, QueryResponse, SourceChunk


def ingest_document(document_id: str, text: str) -> int:
    chunks = chunk_text(text)
    if not chunks:
        return 0

    vectors = embed_many(chunks)

    conn = get_connection()
    with conn.cursor() as cur:
        for chunk, vector in zip(chunks, vectors):
            cur.execute(
                """INSERT INTO chunks (document_id, chunk_text, embedding)
                   VALUES (%s, %s, %s::vector)""",
                (document_id, chunk, vector),
            )
    conn.commit()
    return len(chunks)


def delete_document(document_id: str) -> DeleteResponse:
    conn = get_connection()
    with conn.cursor() as cur:
        cur.execute("DELETE FROM chunks WHERE document_id = %s", (document_id,))
        deleted = cur.rowcount
    conn.commit()
    return DeleteResponse(document_id=document_id, chunks_deleted=deleted)


def answer_query(question: str, document_ids: list[str], top_k: int) -> QueryResponse:
    if not document_ids:
        return QueryResponse(
            answer="Select at least one document before asking a question.",
            sources=[],
        )

    query_vector = embed(question)

    conn = get_connection()
    with conn.cursor() as cur:
        cur.execute(
            """SELECT document_id, chunk_text, 1 - (embedding <=> %s::vector) AS similarity
               FROM chunks
               WHERE document_id = ANY(%s)
               ORDER BY embedding <=> %s::vector
               LIMIT %s""",
            (query_vector, document_ids, query_vector, top_k),
        )
        rows = cur.fetchall()

    if not rows:
        return QueryResponse(
            answer="I couldn't find anything relevant in the selected documents.",
            sources=[],
        )

    context = "\n\n---\n\n".join(row[1] for row in rows)
    answer = generate_answer(question, context)

    sources = [
        SourceChunk(document_id=row[0], chunk_text=row[1], similarity=float(row[2]))
        for row in rows
    ]
    return QueryResponse(answer=answer, sources=sources)