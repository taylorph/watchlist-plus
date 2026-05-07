# Watchlist+

Watchlist+ is a modern media tracking platform for movies, TV shows, and anime built with Next.js, React, TypeScript, and TailwindCSS.

The project was created around a simple idea:

Most media tracking platforms specialize in only one category of entertainment. Movie-focused platforms often lack strong episodic progression systems, while anime-focused trackers usually do not provide a unified experience for television and film.

Watchlist+ explores what a centralized media identity platform could look like by combining discovery, progression tracking, personalized watch states, ratings, rewatches, and watch history into one streamlined experience.

The project intentionally focuses on practical frontend engineering concepts relevant to modern production environments — emphasizing scalable UI architecture, reusable systems, dynamic rendering, persistent state management, and product-oriented UX design rather than static landing-page development.

---

# Core Features

- Unified movie, TV show, and anime tracking
- Trending media discovery feed
- Dynamic media detail pages
- Continue Watching system
- Episode progression tracking
- Ratings system
- Planned / Watching / Completed watch states
- Rewatch tracking
- Responsive dark-mode UI
- Persistent client-side media state management
- Dynamic routing with Next.js App Router
- Reusable modular component architecture

---

# Tech Stack

Frontend:
- Next.js 16
- React
- TypeScript
- TailwindCSS

API / Data:
- TMDb API

Architecture Concepts:
- Component-driven UI systems
- Dynamic route generation
- Persistent state management
- Reusable component architecture
- Client/server rendering separation
- Scalable media object structures
- Responsive UI engineering

---

# Unified Media Tracking

Watchlist+ allows users to track:
- Movies
- TV Shows
- Anime

from a single platform instead of splitting activity across multiple services.

The goal is to create a centralized entertainment tracking experience similar to combining platforms like Letterboxd, AniList, and streaming-service progression systems into one application.

---

# Dynamic Media Pages

Each media entry is generated dynamically using metadata fetched from the TMDb API.

Dynamic route structure:

/media/[type]/[id]

Examples:

/media/movie/936075
/media/tv/30984

Each media page dynamically renders:
- poster artwork
- release information
- descriptions
- ratings
- tracking controls
- episode systems
- progression state

This architecture allows scalable content rendering without manually creating pages for each piece of media.

---

# Episode Progression System

For episodic content such as anime and television series, users can:

- increment progression manually
- decrement progression
- directly set episode counts
- persist watch progress locally
- track current episode against total episodes

Example:

Bleach
127 / 366 Episodes

The progression system was designed around persistent UX flows and scalable watch-state synchronization.

This also creates a realistic streaming-platform experience similar to modern media services.

---

# Continue Watching System

The homepage dynamically surfaces content currently in progress.

The system:
- filters media based on progression state
- prioritizes active shows
- renders personalized continuation cards
- persists viewing state between sessions

This mimics modern streaming UX patterns commonly used in production media applications.

---

# Ratings System

Users can assign ratings using an interactive rating selector.

The architecture supports:
- persistent rating storage
- dynamic updates
- future backend migration
- scalable media metadata expansion

Ratings currently support:
- whole-star ratings
- half-star ratings
- editable values

Example:

★★★★½ 4.5

---

# Watch States

Media can exist in different lifecycle states:

- Planned
- Watching
- Completed

This introduces scalable media-state logic similar to production tracking systems.

Examples:
- Planning future watches
- Tracking in-progress content
- Marking completed media
- Automatically transitioning episodic media into watching states

---

# Rewatch Tracking

Users can track repeat watches using increment-based counters.

Example:

Watched 3×

This system was added to support more realistic entertainment habits and improve long-term profile tracking possibilities.

---

# UI / UX Focus

A major focus of this project was balancing:
- clean visual presentation
- scalability
- maintainability
- usability
- responsive layouts
- rapid iteration speed

Design goals included:
- modern streaming-platform aesthetics
- minimal clutter
- strong readability
- modular styling systems
- smooth interaction flows
- reusable UI patterns

Design inspirations include:
- Netflix
- Letterboxd
- AniList
- Apple TV
- modern entertainment dashboards

---

# Engineering Concepts Demonstrated

This project intentionally emphasizes practical software engineering and frontend architecture concepts relevant to modern teams and production environments.

Key concepts demonstrated include:

- Dynamic routing with Next.js App Router
- Reusable component-driven architecture
- Persistent client-side state systems
- API-driven rendering flows
- Dynamic media metadata integration
- Responsive UI engineering
- Interactive user-state systems
- Product-oriented feature design
- Scalable frontend structure
- Modular application organization
- State synchronization between systems
- Incremental feature iteration

---

# Reusable Component Architecture

The application is intentionally broken into modular reusable systems such as:

- SearchBar
- TrendingSection
- ContinueWatchingSection
- WatchedButton
- EpisodeTracker
- RatingSelector

This improves:
- maintainability
- scalability
- extensibility
- UI consistency
- long-term feature development

The project intentionally avoids monolithic “god component” structures in favor of modular feature separation.

---

# Persistent State Management

The application maintains persistent media states using browser storage.

Tracked data includes:
- watch states
- ratings
- episode progression
- rewatches
- planned media
- continue watching flows

This creates a persistent product experience without requiring authentication infrastructure during early development stages.

The architecture also leaves room for future database migration and cloud synchronization.

---

# API Integration

Watchlist+ integrates with the TMDb API for:
- trending content
- metadata retrieval
- posters
- descriptions
- release information
- search functionality

The API layer dynamically powers the entire discovery and media-detail experience.

---

# Responsive UI Architecture

Layouts were designed mobile-first and scaled upward using responsive Tailwind utilities.

The application was built around:
- responsive spacing systems
- scalable layout containers
- adaptive typography
- reusable card systems
- flexible media grids

---

# Challenges

Some notable engineering and product challenges included:

- synchronizing persistent watch states
- designing scalable media object structures
- balancing UI polish with rapid iteration
- managing progression systems cleanly
- avoiding monolithic architecture
- handling dynamic rendering in Next.js
- designing reusable tracking systems
- maintaining extensibility for future backend migration

---

# Future Plans

Planned future improvements include:

- Authentication system
- Database integration
- Cloud persistence
- User accounts
- Social profiles
- Friends/activity feeds
- Personalized recommendations
- Streaming provider integration
- Watch statistics dashboards
- Advanced filtering systems
- Recommendation algorithms
- Review systems
- Public user profiles

---

# What This Project Demonstrates

This project demonstrates experience with:
- modern React architecture
- Next.js App Router
- scalable frontend engineering
- reusable UI systems
- API-driven application development
- persistent client-side state management
- product-oriented software engineering
- dynamic rendering systems
- responsive UI development
- modular software architecture
- interactive user-state systems
- iterative product development

The goal of Watchlist+ was not just to create another frontend project, but to build something that behaves like a real consumer-facing product with scalable systems and realistic user flows.