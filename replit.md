# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite (wouter routing, TanStack Query, shadcn/ui, framer-motion)

## Artifacts

### Ekhatha Village Website (`artifacts/ekhatha`, preview: `/`)

A full-featured village digital hub for Ekhatha, Madhubani district, Bihar.

**Pages:**
- `/` — Village Dashboard (announcements, events, quick actions, activity feed, stats)
- `/announcements` — Panchayat/govt/utility announcements with category filters
- `/community` — Community posts with admin approval flow
- `/directory` — Smart directory of shops, services, people (searchable)
- `/emergency` — Emergency contacts (doctor, ambulance, police, blood donors, electrician)
- `/events` — Upcoming village events
- `/jobs` — Jobs, govt schemes, tuition, training listings
- `/admin` — Admin panel (password: `ekhatha2024`) for managing all content

### API Server (`artifacts/api-server`, preview: `/api`)

Express 5 REST API serving all village data.

**Routes:** /announcements, /posts, /directory, /emergency, /events, /jobs, /dashboard/summary, /dashboard/recent-activity

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## DB Schema

Tables: `announcements`, `posts`, `directory`, `emergency_contacts`, `events`, `job_listings`

## Notes

- After running codegen, manually fix `lib/api-zod/src/index.ts` to only export `./generated/api` (orval regenerates with stale exports from removed `schemas` config)
- Admin password is hardcoded as `ekhatha2024` stored in localStorage
- Seed data is in Hindi/English mix to reflect village context
