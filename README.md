# Proc0deSpace

Privacy-first virtual office platform with proximity collaboration.

## Monorepo

- `apps/web` — Next.js App Router frontend.
- `apps/api` — NestJS API + Socket.IO realtime gateway + Prisma.
- `packages/shared` — shared event constants/types.

## MVP Included

- Auth (`/auth/signup`, `/auth/login`) + JWT + roles.
- Space CRUD (`/spaces`).
- Realtime presence/movement/chat/screen-share events via Socket.IO.
- Proximity engine for call join/leave events.
- Presence + screenshare session tracking.
- Analytics endpoint (`/analytics`) with day/week aggregation.
- Consent modal and privacy-policy pages.
- Prisma schema/migration + seed script.

## Local setup

```bash
docker compose up -d
pnpm install
pnpm db:migrate
pnpm db:seed
pnpm dev
```

API on `http://localhost:4000`, web on `http://localhost:3000`.
