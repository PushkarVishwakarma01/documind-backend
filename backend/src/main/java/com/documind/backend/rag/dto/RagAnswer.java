package com.documind.backend.rag.dto;

import java.util.List;

public record RagAnswer(String answer, List<SourceChunk> sources) {}
