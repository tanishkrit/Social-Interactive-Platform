package com.dt.controller;

import com.dt.entity.ChatRoom;
import com.dt.entity.Message;
import com.dt.entity.User;
import com.dt.repository.ChatRoomRepository;
import com.dt.repository.MessageRepository;
import com.dt.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/chats")
@CrossOrigin(origins = "*")
public class ChatController {

    private final ChatRoomRepository chatRoomRepository;
    private final MessageRepository messageRepository;
    private final UserRepository userRepository;
    private final SimpMessagingTemplate messagingTemplate;

    public ChatController(ChatRoomRepository chatRoomRepository,
                          MessageRepository messageRepository,
                          UserRepository userRepository,
                          SimpMessagingTemplate messagingTemplate) {
        this.chatRoomRepository = chatRoomRepository;
        this.messageRepository = messageRepository;
        this.userRepository = userRepository;
        this.messagingTemplate = messagingTemplate;
    }

    @GetMapping
    public ResponseEntity<List<ChatRoom>> getUserRooms(Authentication auth) {
        User user = resolveUser(auth);
        return ResponseEntity.ok(chatRoomRepository.findByParticipantsContaining(user));
    }

    @GetMapping("/{roomId}/messages")
    public ResponseEntity<List<Message>> getRoomMessages(@PathVariable String roomId) {
        Optional<ChatRoom> roomOpt = chatRoomRepository.findById(roomId);
        return roomOpt.map(room -> ResponseEntity.ok(messageRepository.findByChatRoomOrderByCreatedAtAsc(room)))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/{roomId}/messages")
    public ResponseEntity<?> sendMessage(@PathVariable String roomId,
                                         @RequestBody Map<String, String> payload,
                                         Authentication auth) {
        Optional<ChatRoom> roomOpt = chatRoomRepository.findById(roomId);
        if (roomOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        ChatRoom room = roomOpt.get();
        User sender = resolveUser(auth);
        String text = payload.getOrDefault("text", "").trim();

        if (text.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Message cannot be empty"));
        }

        Message msg = Message.builder()
                .chatRoom(room)
                .sender(sender)
                .senderName(sender.getName())
                .senderUsername("@" + sender.getUsername())
                .senderAvatar(sender.getAvatar())
                .text(text)
                .isSystem(false)
                .build();

        Message savedMsg = messageRepository.save(msg);

        // Broadcast over STOMP WebSocket topic
        messagingTemplate.convertAndSend("/topic/room/" + roomId, savedMsg);

        return ResponseEntity.ok(savedMsg);
    }

    @PostMapping("/{roomId}/unveil")
    public ResponseEntity<?> unveilBlindDate(@PathVariable String roomId) {
        Optional<ChatRoom> roomOpt = chatRoomRepository.findById(roomId);
        if (roomOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        ChatRoom room = roomOpt.get();
        room.setBlindDateUnveiled(true);
        chatRoomRepository.save(room);

        Message systemMsg = Message.builder()
                .chatRoom(room)
                .senderName("System")
                .senderUsername("system")
                .text("✨ Mutual reveal complete! Identities and photos are now visible. Have an unforgettable hangout!")
                .isSystem(true)
                .build();
        messageRepository.save(systemMsg);

        messagingTemplate.convertAndSend("/topic/room/" + roomId, systemMsg);
        return ResponseEntity.ok(Map.of("unveiled", true));
    }

    private User resolveUser(Authentication auth) {
        if (auth != null) {
            String uid = (String) auth.getPrincipal();
            return userRepository.findByFirebaseUid(uid).orElseGet(this::getOrCreateFallbackUser);
        }
        return getOrCreateFallbackUser();
    }

    private User getOrCreateFallbackUser() {
        return userRepository.findByUsername("tanish_k").orElseGet(() ->
                userRepository.save(User.builder()
                        .firebaseUid("mock-tanish-uid")
                        .username("tanish_k")
                        .name("Tanish K")
                        .email("tanish@dt.app")
                        .avatar("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80")
                        .bio("Building DT platform.")
                        .city("Downtown Metro")
                        .rating(4.96)
                        .hangoutsCompleted(18)
                        .verified(true)
                        .build())
        );
    }
}
