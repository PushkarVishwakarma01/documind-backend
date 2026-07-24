package com.documind.backend.chat.dto;

import com.documind.backend.rag.dto.SourceChunk;
import java.util.List;

public record MessageResponse(
        String id,
        String role,
        String content,
        List<SourceChunk> sources
) {}
