package com.documind.backend.document.dto;

import java.time.Instant;

public record DocumentResponse(
        String id,
        String name,
        String collectionName,
        int chunksCreated,
        Instant createdAt
) {}
