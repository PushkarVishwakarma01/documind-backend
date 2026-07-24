package com.documind.backend.document;

import com.documind.backend.document.dto.DocumentResponse;
import com.documind.backend.document.dto.UploadDocumentRequest;
import com.documind.backend.rag.RagClient;
import com.documind.backend.rag.dto.IngestResult;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    private final DocumentRepository documentRepository;
    private final RagClient ragClient;
    private final DocumentTextExtractor textExtractor;

    public DocumentController(
            DocumentRepository documentRepository,
            RagClient ragClient,
            DocumentTextExtractor textExtractor) {
        this.documentRepository = documentRepository;
        this.ragClient = ragClient;
        this.textExtractor = textExtractor;
    }

    @GetMapping
    public List<DocumentEntity> list(@AuthenticationPrincipal String userId) {
        return documentRepository.findByOwnerId(userId);
    }

    /**
     * Real file upload — what the frontend's paperclip button calls.
     * Extracts text server-side (PDFBox for PDFs) then ingests into RAG.
     */
    @PostMapping(value = "/upload", consumes = "multipart/form-data")
    public ResponseEntity<?> uploadFile(
            @AuthenticationPrincipal String userId,
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "collectionName", required = false) String collectionName) {

        String name = file.getOriginalFilename() != null ? file.getOriginalFilename() : "Untitled";

        String text;
        try {
            text = textExtractor.extract(file);
        } catch (UnsupportedOperationException e) {
            return ResponseEntity.status(HttpStatus.UNSUPPORTED_MEDIA_TYPE).body(e.getMessage());
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Could not read file: " + e.getMessage());
        }

        if (text.isBlank()) {
            return ResponseEntity.badRequest().body("No extractable text found in this file.");
        }

        DocumentEntity doc = new DocumentEntity(userId, name, collectionName);
        documentRepository.save(doc);

        IngestResult result = ragClient.ingest(doc.getId(), text);

        return ResponseEntity.ok(new DocumentResponse(
                doc.getId(), doc.getName(), doc.getCollectionName(),
                result.chunksCreated(), doc.getCreatedAt()));
    }

    /**
     * Programmatic / testing path — send already-extracted text directly
     * as JSON instead of a file. Kept around because it's handy for
     * curl/Postman testing without needing a real PDF on hand.
     */
    @PostMapping(consumes = "application/json")
    public DocumentResponse upload(
            @AuthenticationPrincipal String userId,
            @Valid @RequestBody UploadDocumentRequest req) {

        DocumentEntity doc = new DocumentEntity(userId, req.name(), req.collectionName());
        documentRepository.save(doc);

        IngestResult result = ragClient.ingest(doc.getId(), req.text());

        return new DocumentResponse(
                doc.getId(), doc.getName(), doc.getCollectionName(),
                result.chunksCreated(), doc.getCreatedAt());
    }

    @DeleteMapping("/{id}")
    public void delete(@AuthenticationPrincipal String userId, @PathVariable String id) {
        documentRepository.findById(id).ifPresent(doc -> {
            if (doc.getOwnerId().equals(userId)) {
                ragClient.delete(id);
                documentRepository.deleteById(id);
            }
        });
    }
}
