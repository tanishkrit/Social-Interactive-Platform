package com.dt.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "dt_messages")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "room_id", nullable = false)
    private ChatRoom chatRoom;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "sender_id")
    private User sender;

    @Column(nullable = false)
    private String senderName;

    @Column(nullable = false)
    private String senderUsername; // Unique handle e.g. @marcus_padel

    @Column(length = 1000)
    private String senderAvatar;

    @Column(nullable = false, length = 4000)
    private String text;

    @Builder.Default
    private Boolean isSystem = false;

    @Builder.Default
    private Instant createdAt = Instant.now();
}
