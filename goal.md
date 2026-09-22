# Goal — Social Activity & Connection Platform

## 1. Vision

Build a premium social connection platform that helps people find someone to **do something with**, rather than simply swipe through people looking for dates.

The platform should make it easy for users to discover and connect with people based on a shared **activity, intention, time, location, and interests**.

Dating is one use case — not the identity of the platform.

### Core philosophy

> **Don't find people. Find something to do — and meet the right people while doing it.**

The product should feel like a modern combination of social discovery, activity matching, and real-world experiences.

---

# 2. Core Activity Modes

The initial platform will support six primary connection modes:

### ❤️ Dating Partner

Find someone interested in going on a date or exploring a romantic connection.

### 👀 Blind Date

A dating mode where users can interact without immediately revealing their complete identity/profile.

The experience should create curiosity while maintaining consent, safety, and control over what information is revealed.

### ✈️ Travel Companion

Find people travelling to the same destination around the same time.

Users should be able to specify:

* Destination
* Travel dates
* Budget
* Travel style
* Activities
* Solo/group preference

### 🎮 Gaming Buddy

Find people to play games with.

Users can specify:

* Game
* Platform
* Skill level
* Competitive/casual
* Preferred playing time
* Voice-chat preference

### 🎉 Clubbing Partner

Find people interested in going to clubs, parties, concerts, festivals, or nightlife events together.

### 🏆 Sports Partner

Find people to participate in sports and physical activities together.

Examples:

* Cricket
* Football
* Badminton
* Basketball
* Tennis
* Running
* Cycling
* Gym
* Trekking

---

# 3. Product Direction

The platform should NOT behave like a traditional dating app.

Avoid making the primary interaction:

> Profile → Swipe → Match → Chat

Instead, the primary interaction should be:

> **Activity → Intent → Time → Location → People → Connection**

For example:

> "I want to go clubbing this Saturday."

The platform should answer:

> "Here are people/groups who also want to go."

Another example:

> "I'm travelling to Goa next weekend."

The platform should answer:

> "Here are compatible people travelling during the same period."

---

# 4. User Flow

## Step 1 — Onboarding

Collect only information that is useful for creating meaningful connections.

Potential information:

* Name
* Age
* Profile photo
* Gender
* Location
* Interests
* Hobbies
* Languages
* Social preferences
* Activity preferences
* Availability
* Dating preferences
* Travel preferences
* Gaming preferences
* Sports preferences

Avoid overwhelming users with a large registration form.

---

## Step 2 — Choose What You Want To Do

The home experience should immediately ask:

> **What are you up for?**

Options:

* ❤️ Date
* 👀 Blind Date
* ✈️ Travel
* 🎮 Gaming
* 🎉 Clubbing
* 🏆 Sports

Additional activities can be introduced later.

---

## Step 3 — Define Activity

Depending on the selected mode, ask for relevant information.

Example:

### Clubbing

* Location
* Date
* Time
* Preferred venue/event
* Group size

### Gaming

* Game
* Platform
* Time
* Skill level
* Competitive/casual

### Travel

* Destination
* Dates
* Budget
* Travel style
* Activities

---

## Step 4 — Discover

Show relevant people and/or activity groups.

Matching should consider:

* Activity
* Location
* Time
* Availability
* Interests
* Preferences
* Age range
* Distance
* Compatibility
* User intent

---

# 5. Activity-Based Connections

Connections should belong to an activity.

Example:

```text
User
  ↓
Activity
  ↓
Date + Time
  ↓
Location
  ↓
Participants
```

This allows the platform to support both:

### One-to-one

Person A ↔ Person B

and:

### Group-based

Person A
Person B
Person C
Person D
↓
Activity

````

Examples:

- 4 people going for badminton
- 6 people attending a concert
- 3 people travelling together
- 5 people gaming together
- 8 people going clubbing

---

# 6. Activity Rooms

Every meaningful activity can have a temporary activity room.

Example:

```text
🎉 Saturday Night — Clubbing

Pune

12 people interested

[Join]

Activity Chat
Participants
Location
Time
Safety
````

Activity rooms may contain:

* Group chat
* Participants
* Activity information
* Meeting location
* Time
* Rules
* Safety tools
* Optional profile discovery

After the activity, participants can decide whether to maintain the connection.

---

# 7. Connection Types

The platform should not assume every connection is romantic.

Users should be able to define the nature of the connection.

Examples:

* ❤️ Dating
* 🤝 Friends
* 🎮 Gaming
* ✈️ Travel
* 🏆 Sports
* 🎉 Social
* 🤷 Open to seeing what happens

A connection can evolve over time.

Example:

```text
Gaming Buddy
      ↓
Friend
      ↓
Dating
```

The platform should allow users to change the nature of a connection naturally.

---

# 8. Blind Dating System

Blind dating should be a dedicated experience rather than simply hiding profile photos.

Potential stages:

```text
Stage 1
Basic compatibility
       ↓
Stage 2
Conversation
       ↓
Stage 3
Voice / activity
       ↓
Stage 4
Optional profile reveal
       ↓
Stage 5
Real-world date
```

Users should control what information gets revealed.

Safety and consent are mandatory.

---

# 9. Matching System

The first version should use a transparent rule-based matching system.

Potential matching factors:

```text
Activity
Location
Time
Availability
Age preference
Interests
Intent
Distance
Preferences
Previous interactions
```

Later versions may introduce machine-learning-based recommendations.

The system should prioritize **relevance over quantity**.

The goal is not:

> Show 500 people.

The goal is:

> Show a small number of people who are genuinely relevant to the activity.

---

# 10. Safety

Safety is a core product requirement, not a future feature.

The platform should eventually include:

* Phone/email verification
* Optional identity verification
* Profile reporting
* Blocking
* Spam detection
* Harassment detection
* Image moderation
* Fake-profile detection
* Location privacy
* Date/activity safety tools
* Emergency/help functionality
* Activity sharing with trusted contacts
* Clear community guidelines

Exact location should never be unnecessarily exposed.

Users should have control over what personal information is visible.

---

# 11. Premium Experience

The platform should feel premium from the beginning.

Priorities:

* Clean UI
* Smooth animations
* Fast interactions
* High-quality profile presentation
* Excellent onboarding
* Beautiful activity cards
* Maps and location visualization
* Real-time communication
* Thoughtful micro-interactions
* Minimal clutter

The product should feel closer to a premium consumer social application than a conventional dating website.

---

# 12. Monetization

The core experience should remain useful without requiring payment.

Potential premium features:

### Premium Discovery

More advanced filters and preferences.

### Priority Discovery

Increase visibility for selected activities.

### Premium Blind Dating

Access to additional blind-date experiences.

### Travel Premium

Advanced travel matching and planning.

### Activity Groups

Create larger or private activity groups.

### Premium Events

Access to curated events and experiences.

### Verified Profile

Optional enhanced verification.

Future revenue can also come from:

* Event partnerships
* Venue partnerships
* Travel partnerships
* Club/concert partnerships
* Sports venues
* Premium subscriptions
* Activity/event commissions

Monetization should never compromise user safety or matching quality.

---

# 13. Technology Stack

## Mobile

* React Native
* Expo
* TypeScript

## Backend

* NestJS
* TypeScript
* REST APIs
* WebSockets

## Database

* PostgreSQL
* PostGIS
* Prisma ORM

## Real-time

* Redis
* WebSockets / Socket.IO

## Storage

* AWS S3 or Cloudflare R2

## Authentication

Initially:

* Email
* Phone
* Google
* Apple

Authentication provider can be evaluated between Clerk/Auth0/custom implementation depending on product requirements.

## Maps

* Google Maps or Mapbox

## Notifications

* Firebase Cloud Messaging
* Apple Push Notification Service

## Payments

* Razorpay
* Stripe

## AI

Potential uses:

* Profile assistance
* Activity recommendations
* Conversation assistance
* Moderation
* Recommendation systems
* Safety detection

AI should enhance the product rather than become the product itself.

---

# 14. Backend Architecture

Initial architecture should be a modular monolith.

```text
Mobile App
     ↓
API Gateway / Backend
     ↓
NestJS
     │
     ├── Auth Module
     ├── User Module
     ├── Profile Module
     ├── Activity Module
     ├── Matching Module
     ├── Connection Module
     ├── Chat Module
     ├── Notification Module
     ├── Safety Module
     ├── Payment Module
     └── Admin Module
             │
             ├── PostgreSQL + PostGIS
             ├── Redis
             └── Object Storage
```

Do NOT start with microservices.

The initial goal is fast iteration and product validation.

Services can be separated later if scale requires it.

---

# 15. MVP

The first MVP should NOT attempt to implement everything.

### MVP Features

#### Authentication

* Sign up
* Login
* Phone/email verification

#### Profile

* Basic profile
* Photos
* Interests
* Location
* Preferences

#### Activity Modes

Launch with:

1. ❤️ Dating
2. ✈️ Travel Companion
3. 🎮 Gaming Buddy

The remaining modes can be introduced progressively.

#### Discovery

* Activity selection
* Location
* Date/time
* Relevant people
* Basic filters

#### Connections

* Send interest
* Accept/reject
* Connection creation

#### Chat

* One-to-one messaging
* Basic activity/group chat

#### Safety

* Block
* Report
* Basic moderation

---

# 16. Post-MVP

After validating the core concept:

* 👀 Blind Dating
* 🎉 Clubbing
* 🏆 Sports
* Activity Rooms
* Group activities
* Events
* Advanced matching
* Identity verification
* AI recommendations
* Travel planning
* Premium subscriptions
* Venue/event partnerships

---

# 17. Long-Term Vision

The long-term goal is to become a platform where people can find others for **real-world experiences**.

Instead of asking:

> "Who should I date?"

Users ask:

> "What do I want to do?"

And the platform answers:

> **"Here are people who want to do it with you."**

The platform should eventually support:

```text
Dating
Friends
Travel
Gaming
Sports
Nightlife
Events
Food
Entertainment
Adventure
Learning
Hobbies
```

The ultimate product category is:

> **Social Activity Discovery**

not:

> Dating App.

---

# 18. Product Principles

### 1. Activity first

People should connect through something meaningful.

### 2. Real-world interaction

Encourage users to actually do things together.

### 3. Choice

Users control who they interact with and what information they reveal.

### 4. Safety

Safety must be integrated into every interaction.

### 5. Quality over quantity

Fewer meaningful connections are better than endless profiles.

### 6. No forced romance

Not every connection needs to become a date.

### 7. Premium experience

The product should feel polished, fast, modern, and trustworthy.

### 8. Privacy by design

Never expose more user information than necessary.

---

# 19. Success Metric

The primary metric should NOT be:

> Number of swipes.

Instead:

> **Successful real-world connections created.**

Examples:

* Activities joined
* Activities completed
* Meaningful conversations
* Repeat connections
* Users attending activities
* Connections maintained after activities
* User retention

The ultimate measure of success:

> **Did this app help people do something they wouldn't have done alone?**

---

# 20. Final Goal

Build a platform that makes meeting people feel natural.

Not:

> "I am using a dating app to find someone."

But:

> **"I want to go somewhere, try something, play something, travel somewhere, or experience something — and I don't want to do it alone."**

The platform exists to solve that problem.

**Find something.
Find people.
Go do it.**
