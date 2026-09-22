package com.dt.controller;

import com.dt.entity.Message;
import com.dt.repository.MessageRepository;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class ChatWebSocketController {

    private final MessageRepository messageRepository;

    public ChatWebSocketController(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    @MessageMapping("/chat/{roomId}/send")
    @SendTo("/topic/room/{roomId}")
    public Message handleIncomingMessage(@DestinationVariable String roomId, Message incomingMessage) {
        // Broadcasts to all connected clients listening on /topic/room/{roomId}
        return incomingMessage;
    }
}
