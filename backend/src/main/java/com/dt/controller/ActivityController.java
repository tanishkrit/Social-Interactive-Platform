package com.dt.controller;

import com.dt.entity.Activity;
import com.dt.entity.ChatRoom;
import com.dt.entity.User;
import com.dt.repository.ActivityRepository;
import com.dt.repository.ChatRoomRepository;
import com.dt.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

@RestController
@RequestMapping("/api/activities")
@CrossOrigin(origins = "*")
public class ActivityController {

    private final ActivityRepository activityRepository;
    private final UserRepository userRepository;
    private final ChatRoomRepository chatRoomRepository;

    public ActivityController(ActivityRepository activityRepository,
                              UserRepository userRepository,
                              ChatRoomRepository chatRoomRepository) {
        this.activityRepository = activityRepository;
        this.userRepository = userRepository;
        this.chatRoomRepository = chatRoomRepository;
    }

    @GetMapping
    public ResponseEntity<List<Activity>> getActivities(
            @RequestParam(required = false) String mode,
            @RequestParam(required = false) String timeFilter,
            @RequestParam(required = false) String location) {

        if (mode != null && !mode.isEmpty()) {
            return ResponseEntity.ok(activityRepository.findByMode(mode));
        }
        if (timeFilter != null && !timeFilter.isEmpty()) {
            return ResponseEntity.ok(activityRepository.findByTimeFilter(timeFilter));
        }
        if (location != null && !location.isEmpty()) {
            return ResponseEntity.ok(activityRepository.findByLocationContainingIgnoreCase(location));
        }
        return ResponseEntity.ok(activityRepository.findAll());
    }

    @PostMapping
    public ResponseEntity<?> createActivity(@RequestBody Map<String, Object> payload, Authentication auth) {
        User host = resolveUser(auth);

        String mode = (String) payload.getOrDefault("mode", "clubbing");
        String title = (String) payload.getOrDefault("title", "Hangout");
        String description = (String) payload.getOrDefault("description", "");
        String location = (String) payload.getOrDefault("location", "Downtown");
        String venueName = (String) payload.getOrDefault("venueName", location);
        String dateTime = (String) payload.getOrDefault("dateTime", "Tonight");
        String costSplit = (String) payload.getOrDefault("costSplit", "Split equally");
        Integer spotsTotal = payload.get("spotsTotal") != null ? Integer.parseInt(payload.get("spotsTotal").toString()) : 4;
        String coverImage = (String) payload.getOrDefault("coverImage", "");

        Activity activity = Activity.builder()
                .mode(mode)
                .title(title)
                .description(description)
                .location(location)
                .venueName(venueName)
                .dateTime(dateTime)
                .costSplit(costSplit)
                .spotsTotal(spotsTotal)
                .spotsAvailable(spotsTotal - 1)
                .coverImage(coverImage)
                .host(host)
                .build();

        activity.getParticipants().add(host);
        Activity savedActivity = activityRepository.save(activity);

        // Auto-scaffold squad chat room
        ChatRoom squadRoom = ChatRoom.builder()
                .type("squad")
                .title(title + " Squad")
                .subtitle(dateTime + " • 1 member")
                .avatar(coverImage)
                .mode(mode)
                .pinnedActivity(savedActivity)
                .build();
        squadRoom.getParticipants().add(host);
        chatRoomRepository.save(squadRoom);

        return ResponseEntity.ok(savedActivity);
    }

    @PostMapping("/{id}/rsvp")
    public ResponseEntity<?> rsvpActivity(@PathVariable String id, Authentication auth) {
        User user = resolveUser(auth);
        Optional<Activity> activityOpt = activityRepository.findById(id);

        if (activityOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Activity act = activityOpt.get();
        boolean alreadyIn = act.getParticipants().contains(user);

        if (alreadyIn) {
            act.getParticipants().remove(user);
            act.setSpotsAvailable(Math.min(act.getSpotsTotal(), act.getSpotsAvailable() + 1));
        } else {
            if (act.getSpotsAvailable() <= 0) {
                return ResponseEntity.badRequest().body(Map.of("error", "Squad is full"));
            }
            act.getParticipants().add(user);
            act.setSpotsAvailable(Math.max(0, act.getSpotsAvailable() - 1));

            // Add user to chat room as well
            chatRoomRepository.findByPinnedActivity(act).ifPresent(room -> {
                room.getParticipants().add(user);
                chatRoomRepository.save(room);
            });
        }

        activityRepository.save(act);
        return ResponseEntity.ok(Map.of("rsvpd", !alreadyIn, "spotsAvailable", act.getSpotsAvailable()));
    }

    private User resolveUser(Authentication auth) {
        if (auth != null) {
            String uid = (String) auth.getPrincipal();
            return userRepository.findByFirebaseUid(uid).orElseGet(this::getOrCreateFallbackUser);
        }
        return getOrCreateFallbackUser();
    }

    private User getOrCreateFallbackUser() {
        return userRepository.findByUsername("tanish_k").orElseGet(() -> {
            User demo = User.builder()
                    .firebaseUid("mock-tanish-uid")
                    .username("tanish_k")
                    .name("Tanish K")
                    .email("tanish@dt.app")
                    .avatar("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80")
                    .bio("Building social adventures.")
                    .city("Downtown Metro")
                    .age(25)
                    .rating(4.96)
                    .hangoutsCompleted(18)
                    .verified(true)
                    .activeModes(Set.of("clubbing", "sports", "travel", "gaming"))
                    .vibeTags(Set.of("Deep House", "Padel 3.5+", "Specialty Coffee"))
                    .build();
            return userRepository.save(demo);
        });
    }
}
