# CodeRealm

A real‑time collaborative coding platform with shared editor, voice chat, and an AI helper. Built with **Next.js + Tailwind CSS** on the frontend and **Spring Boot** on the backend.

---

## ✨ Features

- **Rooms & Roles**: Create/join rooms with host/co-host/member roles; invite via link or code.
- **Live Code Editor**: Monaco-based editor, multi-language syntax, tabs/files, cursors & selections, presence avatars.
- **Realtime Sync**: Low‑latency OT/CRDT sync over WebSockets; conflict-safe edits; per-room file tree.
- **Voice Chat (WebRTC)**: One‑click mic control, device selection, mute detection; STUN/TURN support.
- **Chat & Reactions**: Room chat, inline code snippets, emoji/reacts, system events (join/leave).
- **AI Help**: Context-aware assistant (explain code, suggest fixes, generate snippets) with model/provider pluggability.
- **Auth**: Email/password + OAuth (Google/GitHub) + optional guest mode.
- **History**: Recent rooms, reopen sessions, lightweight autosave.
- **Access Control**: Host can lock room, make read-only, or remove participants.
- **Dark UI**: Cosmic theme, keyboard shortcuts, responsive design.

> Scope-friendly: start with core editing, chat, and basic voice; enable AI + advanced controls as you grow.

---

## 🧱 Tech Stack

**Frontend (web/):**
- Next.js (App Router), React 18+, Tailwind CSS v4
- shadcn/ui, lucide-react, Monaco Editor
- State: Zustand (or Redux), @tanstack/react-query
- Realtime: socket.io-client **or** SockJS+STOMP client (choose per backend)
- WebRTC: simple-peer / native APIs

**Backend (server/):**
- Spring Boot 3+, Java 21
- WebSocket: Spring Messaging (STOMP) **or** socket.io-spring (alternative)
- Security: Spring Security + JWT (stateless)
- Data: MongoDB (rooms, files, messages, users)
- Cache/Broker: Redis (presence, rate limit, pub/sub fanout)
- Build: Maven Wrapper
- Optional: OpenAI-compatible client for AI helper

**Infra (optional):**
- Docker Compose (MongoDB, Redis, server, web)
- Nginx reverse proxy; TURN (coturn) for WebRTC relaying

---

## 🗂️ Monorepo Structure

```
coderealm/
├─ web/                 # Next.js app (JSX)
│  ├─ app/              # App Router pages & routes
│  ├─ components/       # UI, editor, chat, voice, layout
│  ├─ lib/              # api client, stores, utils
│  ├─ public/           # icons, manifest, og images
│  └─ package.json
├─ server/              # Spring Boot
│  ├─ src/main/java/... # controllers, services, config
│  ├─ src/main/resources/
│  │  └─ application.yml
│  └─ pom.xml
├─ infra/               # docker, deployment
│  ├─ docker-compose.yml
│  └─ nginx.conf
└─ README.md
```

---

## 🚀 Quick Start (Local)

### Prereqs
- Node.js 20+ and npm (or pnpm/yarn)
- JDK 21 and Maven (`./mvnw` provided)
- MongoDB 7+
- Redis 7+ (recommended for scale)
- (Optional) Docker Desktop

### 1) Backend
```bash
cd server
# configure src/main/resources/application.yml (see below)
./mvnw spring-boot:run
```
Backend will run on `http://localhost:8080`.

### 2) Frontend
```bash
cd web
npm install
npm run dev      # Next.js dev server (Turbopack)
```
Frontend will run on `http://localhost:3000`.

---

## 🔐 Environment Variables

### web/.env.local
```env
# API
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
NEXT_PUBLIC_WS_URL=ws://localhost:8080/ws

# Auth (frontend hints)
NEXT_PUBLIC_OAUTH_GOOGLE_ENABLED=true
NEXT_PUBLIC_OAUTH_GITHUB_ENABLED=true
NEXT_PUBLIC_GUEST_LOGIN_ENABLED=true

# AI (select your provider in UI settings)
NEXT_PUBLIC_AI_PROVIDER=openai

# WebRTC
NEXT_PUBLIC_STUN_URLS=stun:stun.l.google.com:19302
# For production, configure TURN:
# NEXT_PUBLIC_TURN_URLS=turns:turn.example.com:5349
```

### server/src/main/resources/application.yml
```yaml
server:
  port: 8080
  servlet:
    context-path: /

spring:
  data:
    mongodb:
      uri: mongodb://localhost:27017/coderealm
  redis:
    host: localhost
    port: 6379

jwt:
  secret: "change-this-in-prod"
  accessTtl: 3600
  refreshTtl: 2592000

cors:
  allowed-origins: "http://localhost:3000"
  allowed-methods: "GET,POST,PUT,PATCH,DELETE,OPTIONS"

webrtc:
  stun:
    - stun:stun.l.google.com:19302
  # turn:
  #   - turns:turn.example.com:5349?transport=tcp

ai:
  provider: "openai"      # or "ollama", "azure", etc.
  apiKey: "${AI_API_KEY:}"
```

> Replace secrets in production and set robust CORS rules. Use a TURN server for reliable voice chat across networks.

---

## 🧭 Frontend Structure (web/)

```
web/
├─ app/
│  ├─ layout.jsx
│  ├─ page.jsx                    # Home
│  ├─ create/page.jsx             # Create Room
│  ├─ join/page.jsx               # Join Room
│  ├─ open/page.jsx               # Open Rooms
│  ├─ previous/page.jsx           # Recent Rooms
│  └─ realm/[roomId]/page.jsx     # Room
├─ components/
│  ├─ layout/ {Navbar, Footer, PageShell}.jsx
│  ├─ home/ {Hero, FeatureGrid, AboutBlock, FAQ}.jsx
│  ├─ realm/ {MemberList, SidePanel, ChatPanel, Control}.jsx
│  ├─ editors/ {CodeEditor, Terminal, OutputPanel, Toolbar}.jsx
│  ├─ forms/ {CreateRoomForm, JoinRoomForm}.jsx
│  └─ ui/ {Button, Card, Input, Dropdown, Modal, Spinner, Toast}.jsx
├─ lib/
│  ├─ api.js
│  ├─ store.js
│  ├─ sockets.js
│  ├─ rtc.js
│  └─ utils.js
└─ public/ (favicons, icons, manifest)
```

---

## 🧭 Backend Structure (server/)

```
server/src/main/java/com/coderealm/
├─ CodeRealmApplication.java
├─ config/
│  ├─ SecurityConfig.java
│  ├─ WebSocketConfig.java        # STOMP endpoints /ws, /topic, /app
│  ├─ CorsConfig.java
│  └─ JwtConfig.java
├─ auth/
│  ├─ model/ {User, Role}.java
│  ├─ dto/ {AuthRequest, AuthResponse}.java
│  ├─ controller/ AuthController.java
│  ├─ service/ {JwtService, UserService}.java
│  └─ repo/ UserRepository.java
├─ room/
│  ├─ model/ {Room, RoomMember, RoomFile}.java
│  ├─ dto/ {CreateRoomReq, JoinRoomReq}.java
│  ├─ controller/ RoomController.java
│  ├─ service/ RoomService.java
│  └─ repo/ RoomRepository.java
├─ chat/
│  ├─ model/ Message.java
│  ├─ controller/ ChatWsController.java  # /app/room.{id}.chat
│  └─ service/ ChatService.java
├─ editor/
│  ├─ model/ {Doc, Patch}.java
│  ├─ controller/ EditorWsController.java # /app/room.{id}.edit
│  └─ service/ {CrdtService, PresenceService}.java
└─ ai/
   ├─ controller/ AiController.java
   └─ service/ AiService.java
```

---

## 🔌 API & WS Overview

### REST (prefix `/api`)
- `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`
- `GET /me`
- `POST /rooms` (create), `GET /rooms/:id`, `POST /rooms/:id/join`
- `GET /rooms/:id/files`, `POST /rooms/:id/files`
- `GET /rooms/:id/messages`
- `POST /ai/complete` (AI helper proxy)

### WebSocket (STOMP topics)
- Connect to `/ws`
- App destinations: `/app/room.{id}.edit`, `/app/room.{id}.chat`, `/app/room.{id}.presence`
- Subscriptions: `/topic/room.{id}.edit`, `/topic/room.{id}.chat`, `/topic/room.{id}.presence`

> If you choose socket.io instead of STOMP, keep the same channel model but adapt namespaces/events.

---

## 🧪 Development Notes

- **Formatting & Linting**: Prettier + ESLint (web), Spotless (server).
- **Git**: conventional commits; feature branches `feat/<scope>`; PR checks.
- **Env**: never commit `.env*`; use `.env.example` templates.
- **Rate limiting** & **CORS**: enforce in server; use Helmet on web.
- **TURN server**: mandatory for production-quality voice (e.g., coturn with TLS).

---

## 🐳 Docker (optional)

`infra/docker-compose.yml`
```yaml
version: "3.9"
services:
  mongo:
    image: mongo:7
    ports: ["27017:27017"]
    volumes: ["mongo:/data/db"]
  redis:
    image: redis:7
    ports: ["6379:6379"]
  server:
    build: ../server
    env_file: ../server/.env
    depends_on: [mongo, redis]
    ports: ["8080:8080"]
  web:
    build: ../web
    environment:
      - NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
      - NEXT_PUBLIC_WS_URL=ws://localhost:8080/ws
    ports: ["3000:3000"]
    depends_on: [server]
volumes:
  mongo: {}
```

---

## 🛡️ Production Checklist

- HTTPS everywhere (proxy/ingress).
- TURN with TLS and authentication.
- Strong JWT secrets, short TTLs, refresh rotation.
- CORS allow-list; CSRF disabled for pure APIs.
- DB indices on roomId/userId; TTL for presence.
- Log redaction; structured logs; tracing (OpenTelemetry).

---

## ☁️ Deployment

- **Web**: Vercel (or any Node host). Set `NEXT_PUBLIC_*` envs accordingly.
- **Server**: Railway/Render/AWS/Azure/GCP. Expose 8080, WebSocket upgrade enabled.
- **DB/Cache**: Managed MongoDB Atlas + Redis Cloud.
- **TURN**: Self-host coturn or managed provider.

---

## 🗺️ Roadmap

- Multi-file collaborative projects & snapshots
- Per-room permissions & hand-raise
- Screen share & whiteboard
- AI code review & test generation
- Recording & playback
- Plugin system for language tools

---

## 🤝 Contributing

PRs welcome! Please open an issue for major changes. Follow the coding standards above.

---

## 📄 License

MIT © CodeRealm Contributors
