-- Owned by Spring Boot's Flyway migrations even though only the FastAPI
-- rag-service reads/writes this table. Keeping one migration tool as the
-- single source of truth for the whole database avoids two services
-- fighting over schema ownership.
--
-- VECTOR(768) matches Gemini's embedding output_dimensionality as
-- configured in rag-service/app/config.py. If you change EMBEDDING_DIMENSIONS
-- there, update this column's dimension to match — pgvector requires an
-- exact match, and changing it later means dropping and re-ingesting.
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE chunks (
    id          BIGSERIAL PRIMARY KEY,
    document_id VARCHAR(36) NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    chunk_text  TEXT NOT NULL,
    embedding   VECTOR(768) NOT NULL,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_chunks_document_id ON chunks (document_id);

-- Add once you have real data volume:
-- CREATE INDEX idx_chunks_embedding ON chunks
--   USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);
