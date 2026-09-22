package com.dt.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "dt_activities")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Activity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false, length = 30)
    private String mode; // dating, blind_date, travel, gaming, clubbing, sports

    @Column(nullable = false)
    private String title;

    @Column(length = 3000)
    private String description;

    @Column(nullable = false)
    private String location;

    private String venueName;

    @Builder.Default
    private Double distanceKm = 1.5;

    @Column(nullable = false)
    private String dateTime;

    @Builder.Default
    private String timeFilter = "tonight";

    @Builder.Default
    private String costSplit = "Split equally";

    @Builder.Default
    private Integer spotsTotal = 4;

    @Builder.Default
    private Integer spotsAvailable = 3;

    @Column(length = 1000)
    private String coverImage;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "host_id", nullable = false)
    private User host;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "activity_participants",
        joinColumns = @JoinColumn(name = "activity_id"),
        inverseJoinColumns = @JoinColumn(name = "user_id")
    )
    @Builder.Default
    private Set<User> participants = new HashSet<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "activity_tags", joinColumns = @JoinColumn(name = "activity_id"))
    @Column(name = "tag")
    @Builder.Default
    private Set<String> tags = new HashSet<>();

    @Builder.Default
    private Instant createdAt = Instant.now();
}
