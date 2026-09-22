package com.dt.controller;

import com.dt.entity.User;
import com.dt.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserProfileController {

    private final UserRepository userRepository;

    public UserProfileController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/{idOrUsername}")
    public ResponseEntity<?> getUserProfile(@PathVariable String idOrUsername) {
        String clean = idOrUsername.trim().toLowerCase().replaceAll("^@", "");
        Optional<User> user = userRepository.findById(idOrUsername);
        if (user.isEmpty()) {
            user = userRepository.findByUsername(clean);
        }
        if (user.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(user.get());
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody Map<String, Object> body, Authentication auth) {
        User user = resolveUser(auth);

        if (body.containsKey("username")) {
            String newUsername = ((String) body.get("username")).trim().toLowerCase().replaceAll("^@", "");
            if (!newUsername.equalsIgnoreCase(user.getUsername())) {
                if (userRepository.existsByUsername(newUsername)) {
                    return ResponseEntity.badRequest().body(Map.of("error", "Username @" + newUsername + " is already taken"));
                }
                user.setUsername(newUsername);
            }
        }

        if (body.containsKey("name")) user.setName((String) body.get("name"));
        if (body.containsKey("avatar")) user.setAvatar((String) body.get("avatar"));
        if (body.containsKey("bio")) user.setBio((String) body.get("bio"));
        if (body.containsKey("city")) user.setCity((String) body.get("city"));
        if (body.containsKey("age")) user.setAge(Integer.parseInt(body.get("age").toString()));
        if (body.containsKey("dob")) user.setDob((String) body.get("dob"));
        if (body.containsKey("gender")) user.setGender((String) body.get("gender"));
        if (body.containsKey("occupation")) user.setOccupation((String) body.get("occupation"));
        if (body.containsKey("languages")) user.setLanguages((String) body.get("languages"));
        if (body.containsKey("photosWithCaptionsJson")) user.setPhotosWithCaptionsJson((String) body.get("photosWithCaptionsJson"));
        if (body.containsKey("goingOutVibesJson")) user.setGoingOutVibesJson((String) body.get("goingOutVibesJson"));
        if (body.containsKey("promptsJson")) user.setPromptsJson((String) body.get("promptsJson"));

        if (body.get("activeModes") instanceof Iterable) {
            user.getActiveModes().clear();
            for (Object m : (Iterable<?>) body.get("activeModes")) {
                user.getActiveModes().add(m.toString());
            }
        }

        if (body.get("vibeTags") instanceof Iterable) {
            user.getVibeTags().clear();
            for (Object t : (Iterable<?>) body.get("vibeTags")) {
                user.getVibeTags().add(t.toString());
            }
        }

        if (body.containsKey("incognitoMode")) {
            user.setIncognitoMode(Boolean.parseBoolean(body.get("incognitoMode").toString()));
        }

        User saved = userRepository.save(user);
        return ResponseEntity.ok(saved);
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
