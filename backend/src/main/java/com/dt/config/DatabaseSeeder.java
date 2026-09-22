package com.dt.config;

import com.dt.entity.Activity;
import com.dt.entity.ChatRoom;
import com.dt.entity.Message;
import com.dt.entity.User;
import com.dt.repository.ActivityRepository;
import com.dt.repository.ChatRoomRepository;
import com.dt.repository.MessageRepository;
import com.dt.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Set;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DatabaseSeeder.class);

    private final UserRepository userRepository;
    private final ActivityRepository activityRepository;
    private final ChatRoomRepository chatRoomRepository;
    private final MessageRepository messageRepository;

    public DatabaseSeeder(UserRepository userRepository,
                          ActivityRepository activityRepository,
                          ChatRoomRepository chatRoomRepository,
                          MessageRepository messageRepository) {
        this.userRepository = userRepository;
        this.activityRepository = activityRepository;
        this.chatRoomRepository = chatRoomRepository;
        this.messageRepository = messageRepository;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return;
        }

        log.info("Seeding DT database with initial verified users, activities, and squads...");

        // 1. Seed Users
        User tanish = userRepository.save(User.builder()
                .firebaseUid("mock-tanish-uid")
                .username("tanish_k")
                .name("Tanish K")
                .email("tanish@dt.app")
                .avatar("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80")
                .bio("Building experiences, playing padel on weekends, and looking for techno & travel squads.")
                .city("Downtown Metro")
                .age(25)
                .dob("2000-08-14")
                .gender("Male")
                .occupation("Creative Technologist & DJ")
                .languages("English, Hindi")
                .rating(4.96)
                .hangoutsCompleted(18)
                .verified(true)
                .activeModes(Set.of("clubbing", "sports", "travel", "gaming"))
                .vibeTags(Set.of("Deep House", "Padel 3.5+", "Specialty Coffee", "Road Trips"))
                .build());

        User elena = userRepository.save(User.builder()
                .firebaseUid("mock-elena-uid")
                .username("elena_dj")
                .name("Elena Rostova")
                .email("elena@dt.app")
                .avatar("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80")
                .bio("Vinyl collector, resident selector & late-night espresso enthusiast.")
                .city("Downtown Metro")
                .age(26)
                .dob("1999-11-20")
                .gender("Female")
                .occupation("Sound Designer & DJ")
                .languages("English, Russian, French")
                .rating(4.98)
                .hangoutsCompleted(42)
                .verified(true)
                .activeModes(Set.of("clubbing", "dating"))
                .vibeTags(Set.of("Techno", "Nightlife", "Loft Vibes", "Electronic"))
                .build());

        User marcus = userRepository.save(User.builder()
                .firebaseUid("mock-marcus-uid")
                .username("marcus_padel")
                .name("Marcus Vance")
                .email("marcus@dt.app")
                .avatar("https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80")
                .bio("Padel obsessive, hyrox finisher & amateur specialty coffee roaster.")
                .city("Downtown Metro")
                .age(28)
                .rating(4.95)
                .hangoutsCompleted(31)
                .verified(true)
                .activeModes(Set.of("sports", "travel"))
                .vibeTags(Set.of("Padel", "Cardio", "Intermediate", "Social Match"))
                .build());

        // 2. Seed Activities
        Activity rave = activityRepository.save(Activity.builder()
                .mode("clubbing")
                .title("Secret Boiler Room Style Rave: Melodic Techno")
                .description("We secured an intimate loft with funktion-one sound system in the arts warehouse district. Looking for 3 melodic techno lovers to split our table & groove till dawn.")
                .location("Warehouse Loft 4B, Arts District")
                .venueName("Subterranean Arts Loft")
                .distanceKm(2.4)
                .dateTime("Tonight, 11:30 PM")
                .timeFilter("tonight")
                .costSplit("Split equally")
                .spotsTotal(5)
                .spotsAvailable(2)
                .coverImage("https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1000&auto=format&fit=crop&q=80")
                .host(elena)
                .tags(Set.of("Techno", "Nightlife", "Loft Vibes", "Electronic"))
                .build());
        rave.getParticipants().add(elena);
        rave.getParticipants().add(tanish);
        activityRepository.save(rave);

        Activity padel = activityRepository.save(Activity.builder()
                .mode("sports")
                .title("Sunset Padel Match: Intermediate 3.5+")
                .description("Looking for a fourth player to join our 90-minute doubles padel session under stadium floodlights.")
                .location("The Padel Club, Waterfront Court 3")
                .venueName("Waterfront Padel Pavilion")
                .distanceKm(1.8)
                .dateTime("Tomorrow, 6:00 PM")
                .timeFilter("this_weekend")
                .costSplit("Cover your own")
                .spotsTotal(4)
                .spotsAvailable(1)
                .coverImage("https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1000&auto=format&fit=crop&q=80")
                .host(marcus)
                .tags(Set.of("Padel", "Cardio", "Intermediate"))
                .build());
        padel.getParticipants().add(marcus);
        activityRepository.save(padel);

        // 3. Seed Squad Chat Room
        ChatRoom raveSquad = chatRoomRepository.save(ChatRoom.builder()
                .type("squad")
                .title("Boiler Room Loft Rave Squad")
                .subtitle("Tonight, 11:30 PM • 3 members")
                .avatar(rave.getCoverImage())
                .mode("clubbing")
                .pinnedActivity(rave)
                .build());
        raveSquad.getParticipants().add(elena);
        raveSquad.getParticipants().add(tanish);
        chatRoomRepository.save(raveSquad);

        messageRepository.save(Message.builder()
                .chatRoom(raveSquad)
                .sender(elena)
                .senderName(elena.getName())
                .senderUsername("@" + elena.getUsername())
                .senderAvatar(elena.getAvatar())
                .text("Hey squad! Drinks and water are stocked at the table. Funktion-One is sounding incredible.")
                .build());

        // 4. Seed Direct Chat Room
        ChatRoom padelDm = chatRoomRepository.save(ChatRoom.builder()
                .type("direct")
                .title("Marcus Vance")
                .subtitle("@marcus_padel")
                .avatar(marcus.getAvatar())
                .mode("sports")
                .build());
        padelDm.getParticipants().add(marcus);
        padelDm.getParticipants().add(tanish);
        chatRoomRepository.save(padelDm);

        messageRepository.save(Message.builder()
                .chatRoom(padelDm)
                .sender(marcus)
                .senderName(marcus.getName())
                .senderUsername("@" + marcus.getUsername())
                .senderAvatar(marcus.getAvatar())
                .text("Hey man, bringing 2 spare carbon rackets if you want to try them out!")
                .build());

        log.info("Database seeding complete. Seeded 3 users, 2 activities, and 2 chat rooms.");
    }
}
