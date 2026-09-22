package com.dt.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "dt_chat_rooms")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ChatRoom {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false, length = 30)
    private String type; // direct, squad, blind_date

    @Column(nullable = false)
    private String title;

    private String subtitle;

    @Column(length = 1000)
    private String avatar;

    private String mode;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pinned_activity_id")
    private Activity pinnedActivity;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
        name = "chat_room_participants",
        joinColumns = @JoinColumn(name = "room_id"),
        inverseJoinColumns = @JoinColumn(name = "user_id")
    )
    @Builder.Default
    private Set<User> participants = new HashSet<>();

    @Builder.Default
    private Boolean blindDateUnveiled = false;

    @Builder.Default
    private Instant createdAt = Instant.now();
}
