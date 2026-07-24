package com.documind.backend.rag;

import com.documind.backend.rag.dto.IngestResult;
import com.documind.backend.rag.dto.RagAnswer;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Component
public class RagClientImpl implements RagClient {

    private final RestClient restClient;
    private final String internalApiKey;

    public RagClientImpl(
            @Value("${rag.service.url}") String baseUrl,
            @Value("${rag.service.api-key}") String internalApiKey) {
        this.internalApiKey = internalApiKey;

        SimpleClientHttpRequestFactory requestFactory = new SimpleClientHttpRequestFactory();
        requestFactory.setConnectTimeout(5_000);
        requestFactory.setReadTimeout(30_000);

        this.restClient = RestClient.builder()
                .baseUrl(baseUrl)
                .requestFactory(requestFactory)
                .build();
    }

    @Override
    public IngestResult ingest(String documentId, String text) {
        return restClient.post()
                .uri("/ingest")
                .contentType(MediaType.APPLICATION_JSON)
                .header("x-internal-key", internalApiKey)
                .body(Map.of("document_id", documentId, "text", text))
                .retrieve()
                .body(IngestResult.class);
    }

    @Override
    public void delete(String documentId) {
        restClient.delete()
                .uri("/documents/{documentId}", documentId)
                .header("x-internal-key", internalApiKey)
                .retrieve()
                .toBodilessEntity();
    }

    @Override
    public RagAnswer query(String question, List<String> documentIds, int topK) {
        return restClient.post()
                .uri("/query")
                .contentType(MediaType.APPLICATION_JSON)
                .header("x-internal-key", internalApiKey)
                .body(Map.of(
                        "question", question,
                        "document_ids", documentIds,
                        "top_k", topK))
                .retrieve()
                .body(RagAnswer.class);
    }
}
