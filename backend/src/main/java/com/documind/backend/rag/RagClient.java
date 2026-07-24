package com.documind.backend.rag;

import com.documind.backend.rag.dto.IngestResult;
import com.documind.backend.rag.dto.RagAnswer;

import java.util.List;

public interface RagClient {
    IngestResult ingest(String documentId, String text);
    void delete(String documentId);
    RagAnswer query(String question, List<String> documentIds, int topK);
}
