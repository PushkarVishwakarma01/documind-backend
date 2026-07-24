package com.documind.backend.chat.dto;

import jakarta.validation.constraints.NotBlank;
import java.util.List;

public record SendMessageRequest(
        @NotBlank String content,
        List<String> documentIds
) {}
