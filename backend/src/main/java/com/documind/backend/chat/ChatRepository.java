package com.documind.backend.chat;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ChatRepository extends JpaRepository<Chat, String> {
    List<Chat> findByOwnerIdOrderByCreatedAtDesc(String ownerId);
}
