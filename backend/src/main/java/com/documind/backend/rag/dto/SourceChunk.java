package com.documind.backend.rag.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public record SourceChunk(
        @JsonProperty("document_id") String documentId,
        @JsonProperty("chunk_text") String chunkText,
        double similarity
) {}
