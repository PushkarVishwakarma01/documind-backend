package com.documind.backend.chat;

import com.documind.backend.chat.dto.CreateChatRequest;
import com.documind.backend.chat.dto.MessageResponse;
import com.documind.backend.chat.dto.SendMessageRequest;
import com.documind.backend.rag.RagClient;
import com.documind.backend.rag.dto.RagAnswer;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chats")
public class ChatController {

    private final ChatRepository chatRepository;
    private final MessageRepository messageRepository;
    private final RagClient ragClient;

    public ChatController(ChatRepository chatRepository, MessageRepository messageRepository, RagClient ragClient) {
        this.chatRepository = chatRepository;
        this.messageRepository = messageRepository;
        this.ragClient = ragClient;
    }

    @GetMapping
    public List<Chat> list(@AuthenticationPrincipal String userId) {
        return chatRepository.findByOwnerIdOrderByCreatedAtDesc(userId);
    }

    @PostMapping
    public Chat create(@AuthenticationPrincipal String userId, @RequestBody CreateChatRequest req) {
        String title = (req.title() == null || req.title().isBlank()) ? "New Chat" : req.title();
        return chatRepository.save(new Chat(userId, title));
    }

    @GetMapping("/{chatId}/messages")
    public List<Message> messages(@PathVariable String chatId) {
        return messageRepository.findByChatIdOrderByCreatedAtAsc(chatId);
    }

    @PostMapping("/{chatId}/messages")
    public MessageResponse send(@PathVariable String chatId, @Valid @RequestBody SendMessageRequest req) {
        messageRepository.save(new Message(chatId, "user", req.content()));

        List<String> documentIds = req.documentIds() == null ? List.of() : req.documentIds();
        RagAnswer answer = ragClient.query(req.content(), documentIds, 5);

        Message assistantMessage = messageRepository.save(
                new Message(chatId, "assistant", answer.answer()));

        return new MessageResponse(
                assistantMessage.getId(),
                assistantMessage.getRole(),
                assistantMessage.getContent(),
                answer.sources());
    }
}
