package com.documind.backend.document;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "documents")
public class DocumentEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(name = "owner_id", nullable = false)
    private String ownerId;

    @Column(nullable = false)
    private String name;

    @Column(name = "collection_name")
    private String collectionName;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    protected DocumentEntity() {
        // JPA
    }

    public DocumentEntity(String ownerId, String name, String collectionName) {
        this.ownerId = ownerId;
        this.name = name;
        this.collectionName = collectionName;
    }

    public String getId() {
        return id;
    }

    public String getOwnerId() {
        return ownerId;
    }

    public String getName() {
        return name;
    }

    public String getCollectionName() {
        return collectionName;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
