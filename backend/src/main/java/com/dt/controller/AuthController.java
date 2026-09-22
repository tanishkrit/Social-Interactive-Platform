package com.dt.controller;

import com.dt.entity.User;
import com.dt.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;
import java.util.Set;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/check-username")
    public ResponseEntity<?> checkUsernameAvailability(@RequestParam String username) {
        String clean = username.trim().toLowerCase().replaceAll("^@", "");

        if (clean.length() < 3) {
            return ResponseEntity.ok(Map.of("available", false, "message", "Must be at least 3 characters"));
        }
        if (clean.length() > 20) {
            return ResponseEntity.ok(Map.of("available", false, "message", "Cannot exceed 20 characters"));
        }
        if (!clean.matches("^[a-z0-9_]+$")) {
            return ResponseEntity.ok(Map.of("available", false, "message", "Letters, numbers, and underscores only"));
        }

        boolean exists = userRepository.existsByUsername(clean);
        if (exists) {
            return ResponseEntity.ok(Map.of("available", false, "message", "@" + clean + " is already taken"));
        }
        return ResponseEntity.ok(Map.of("available", true, "message", "@" + clean + " is available!"));
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerOrCompleteOnboarding(@RequestBody Map<String, Object> body,
                                                           Authentication auth) {
        String uid = auth != null ? (String) auth.getPrincipal() : "mock-uid-" + System.currentTimeMillis();
        String username = ((String) body.getOrDefault("username", "")).trim().toLowerCase().replaceAll("^@", "");

        if (userRepository.existsByUsername(username)) {
            return ResponseEntity.badRequest().body(Map.of("error", "Username already taken"));
        }

        String name = (String) body.getOrDefault("name", "User");
        String email = (String) body.getOrDefault("email", username + "@dt.app");
        String avatar = (String) body.getOrDefault("avatar", "");
        String bio = (String) body.getOrDefault("bio", "");
        String city = (String) body.getOrDefault("city", "Downtown Metro");
        Integer age = body.get("age") != null ? Integer.parseInt(body.get("age").toString()) : 24;

        User user = User.builder()
                .firebaseUid(uid)
                .username(username)
                .name(name)
                .email(email)
                .avatar(avatar)
                .bio(bio)
                .city(city)
                .age(age)
                .rating(5.0)
                .hangoutsCompleted(0)
                .verified(false)
                .build();

        if (body.get("activeModes") instanceof Iterable) {
            for (Object m : (Iterable<?>) body.get("activeModes")) {
                user.getActiveModes().add(m.toString());
            }
        } else {
            user.setActiveModes(Set.of("clubbing", "sports"));
        }

        if (body.get("vibeTags") instanceof Iterable) {
            for (Object t : (Iterable<?>) body.get("vibeTags")) {
                user.getVibeTags().add(t.toString());
            }
        }

        User saved = userRepository.save(user);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(Authentication auth) {
        if (auth == null) {
            return ResponseEntity.status(401).body(Map.of("error", "Unauthenticated"));
        }
        String uid = (String) auth.getPrincipal();
        Optional<User> user = userRepository.findByFirebaseUid(uid);
        return user.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(404).build());
    }
}
