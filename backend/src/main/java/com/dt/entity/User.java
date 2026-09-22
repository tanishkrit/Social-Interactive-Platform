package com.dt.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "dt_users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false, unique = true)
    private String firebaseUid;

    @Column(nullable = false, unique = true, length = 30)
    private String username; // Enforces unique handle e.g. "alex_m"

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String name;

    @Column(length = 1000)
    private String avatar;

    @Column(length = 2000)
    private String bio;

    private String city;

    private Integer age;

    @Column(length = 20)
    private String dob; // YYYY-MM-DD (enforces 18+)

    @Column(length = 30)
    private String gender;

    @Column(length = 100)
    private String occupation;

    @Column(length = 200)
    private String languages;

    @Column(columnDefinition = "TEXT")
    private String photosWithCaptionsJson;

    @Column(columnDefinition = "TEXT")
    private String goingOutVibesJson;

    @Column(columnDefinition = "TEXT")
    private String promptsJson;

    @Builder.Default
    private Double rating = 5.0;

    @Builder.Default
    private Integer hangoutsCompleted = 0;

    @Builder.Default
    private Boolean verified = false;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "user_active_modes", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "mode_key")
    @Builder.Default
    private Set<String> activeModes = new HashSet<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "user_vibe_tags", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "vibe_tag")
    @Builder.Default
    private Set<String> vibeTags = new HashSet<>();

    @Builder.Default
    private Boolean incognitoMode = false;

    @Builder.Default
    private Boolean allowSquadInvites = true;

    @Builder.Default
    private Instant createdAt = Instant.now();
}
