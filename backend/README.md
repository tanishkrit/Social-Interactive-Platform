# DT Platform — Java + Spring Boot Backend

Production-grade backend service for the **DT** social activity and connection platform, built with **Java 21** and **Spring Boot 3.3.4**.

---

## Architecture & Features

- **Unique Username Guarantee**: `@Column(unique = true, nullable = false) username` enforced at database and API levels (`/api/auth/check-username`).
- **Firebase Authentication**: Security filter validating Firebase ID tokens via Google Firebase Admin SDK with local development fallback.
- **Activity Feed & Hangout Engine**: Full CRUD for activities across all 6 modes (`dating`, `blind_date`, `travel`, `gaming`, `clubbing`, `sports`), location & time filters, and RSVP capacity tracking.
- **Real-Time Messaging**: STOMP over WebSockets (`/ws`, `/topic/room/{roomId}`) supporting:
  - 1-on-1 Direct Messaging (with verified user `@handle`).
  - Activity Squad Group Chats (auto-created on activity publication with pinned venue details).
  - Blind Date Mystery Lounge (with progressive mutual unveil mechanism).
- **Profile Customization**: Endpoints to customize display name, avatar, bio, active modes, vibe tags, and privacy controls.

---

## Quick Start

### 1. Run with PowerShell (Automated Maven bootstrap)
```powershell
cd backend
powershell -ExecutionPolicy Bypass -File .\run-backend.ps1
```

### 2. Run with standard Maven (if installed)
```bash
cd backend
mvn spring-boot:run
```

The server starts on port `8080`.

---

## API Endpoints Reference

### Authentication & Identity
- `GET /api/auth/check-username?username={handle}` — Check unique username availability
- `POST /api/auth/register` — Register or complete onboarding
- `GET /api/auth/me` — Fetch authenticated user profile

### Activities & Hangouts
- `GET /api/activities?mode={mode}&timeFilter={time}&location={city}` — Feed search
- `POST /api/activities` — Host and publish a new hangout (auto-generates squad chat)
- `POST /api/activities/{id}/rsvp` — RSVP to join squad or cancel

### Chats & Messaging
- `GET /api/chats` — User's active chat rooms (direct, squad, blind date)
- `GET /api/chats/{roomId}/messages` — Message history
- `POST /api/chats/{roomId}/messages` — Send message (broadcasts to WebSocket topic)
- `POST /api/chats/{roomId}/unveil` — Mutual unveil action for Blind Date

### WebSockets (STOMP)
- **Endpoint**: `ws://localhost:8080/ws` (with SockJS fallback)
- **Send destination**: `/app/chat/{roomId}/send`
- **Subscribe topic**: `/topic/room/{roomId}`

### Profile Customization
- `PUT /api/users/profile` — Update name, handle, bio, active modes, vibe tags, and privacy settings

---

## Database & Firebase Setup

- **Development**: Runs with in-memory H2 database by default. Console available at `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:dtdb`, User: `sa`, Password: empty).
- **Production PostgreSQL**: Provide `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`.
- **Production Firebase**: Set `firebase.enabled=true` in `application.yml` and place your Google `firebase-service-account.json` into `src/main/resources/`.
