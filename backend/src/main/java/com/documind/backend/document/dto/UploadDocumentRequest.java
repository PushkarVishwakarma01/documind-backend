package com.documind.backend.document.dto;

import jakarta.validation.constraints.NotBlank;

// MVP: accepts already-extracted plain text. Swap in a multipart file
// upload + PDF/DOCX text extraction (e.g. Apache PDFBox / Tika) once
// the happy path with plain text is working end to end.
public record UploadDocumentRequest(
        @NotBlank String name,
        String collectionName,
        @NotBlank String text
) {}
