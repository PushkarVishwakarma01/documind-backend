package com.documind.backend.document;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Set;

@Component
public class DocumentTextExtractor {

    private static final Set<String> PLAIN_TEXT_EXTENSIONS = Set.of("txt", "md");

    /**
     * Extracts text from an uploaded file. PDF is handled via PDFBox;
     * .txt/.md are read directly as UTF-8.
     *
     * DOC/DOCX isn't wired up yet — Apache POI would be the natural
     * addition (HWPFDocument / XWPFDocument) if you need it. Throwing
     * here rather than silently returning garbage.
     */
    public String extract(MultipartFile file) throws IOException {
        String extension = extension(file.getOriginalFilename());

        if ("pdf".equals(extension)) {
            try (PDDocument document = Loader.loadPDF(file.getBytes())) {
                return new PDFTextStripper().getText(document);
            }
        }

        if (PLAIN_TEXT_EXTENSIONS.contains(extension)) {
            return new String(file.getBytes(), StandardCharsets.UTF_8);
        }

        throw new UnsupportedOperationException(
                "Unsupported file type: ." + extension + ". Supported for now: .pdf, .txt, .md");
    }

    private String extension(String filename) {
        if (filename == null || !filename.contains(".")) return "";
        return filename.substring(filename.lastIndexOf('.') + 1).toLowerCase();
    }
}
