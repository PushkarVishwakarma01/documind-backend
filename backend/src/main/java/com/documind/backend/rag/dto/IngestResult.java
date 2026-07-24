package com.documind.backend.rag.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public record IngestResult(
        @JsonProperty("document_id") String documentId,
        @JsonProperty("chunks_created") int chunksCreated
) {}
