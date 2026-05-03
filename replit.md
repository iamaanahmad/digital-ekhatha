# Ekhatha Village Portal

A comprehensive village website for **Ekhatha** village (Madhubani district, Bihar, India). Built as a digital hub connecting villagers with local services, panchayat announcements, and community information.

## Architecture

**Monorepo** (pnpm workspace):

```
artifacts/
  ekhatha/          — React + Vite frontend (village website)
  api-server/       — Express 5 + Drizzle ORM backend
lib/
  api-spec/         — OpenAPI spec (source of truth)
  api-zod/          — Generated Zod schemas
  api-client-react/ — Generated React Query hooks
  db/               — Drizzle schema + migrations
```

## Tech Stack

**Frontend** (`artifacts/ekhatha`):
- React + Vite + TypeScript
- TailwindCSS v4 (optimize: false for Clerk layer compat)
- shadcn/ui components
- wouter (routing)
- TanStack Query (data fetching)
- framer-motion (animations)
- Clerk (`@clerk/react`) for authentication
- Custom i18n context (Hindi / Urdu / English translations)

**Backend** (`artifacts/api-server`):
- Express 5 + TypeScript
- Drizzle ORM + PostgreSQL
- Clerk (`@clerk/express`) for auth middleware
- Role-based access: superadmin / admin / user (stored in Clerk `publicMetadata.role`)
- Pino logger

## Routes

| Path | Description |
|------|-------------|
| `/` | Dashboard (hero, quick actions, stats, announcements, events) |
| `/announcements` | Panchayat announcements with category filters |
| `/community` | Community posts (submit + admin approval flow) |
| `/directory` | Village directory (shops, services, people) |
| `/emergency` | Emergency contacts with tap-to-call |
| `/events` | Village events calendar |
| `/jobs` | Jobs, government schemes, tuition, training |
| `/admin` | Admin panel (Clerk role gate) |
| `/sign-in` | Clerk sign-in page (custom styled) |
| `/sign-up` | Clerk sign-up page |

## API Endpoints

All under `/api/`:
- `GET/POST /announcements` — Village announcements
- `GET/POST /posts` + `PATCH /posts/:id/status` + `DELETE /posts/:id` — Community posts
- `GET/POST /directory` + `DELETE /directory/:id` — Directory entries
- `GET/POST /emergency` + `DELETE /emergency/:id` — Emergency contacts
- `GET/POST /events` + `DELETE /events/:id` — Events
- `GET/POST /jobs` + `DELETE /jobs/:id` — Job listings
- `GET /dashboard/summary` — Stats summary
- `GET /dashboard/recent-activity` — Activity feed
- `GET /admin/me` — Current user role (auth required)
- `GET /admin/users` — All users (superadmin only)
- `POST /admin/set-role` — Set user role (superadmin only)

## Authentication

- Clerk (whitelabel, provisioned for this Replit project)
- Dev key: `VITE_CLERK_PUBLISHABLE_KEY` in `artifacts/ekhatha/.env`
- Server: `CLERK_SECRET_KEY` in environment
- Roles stored in Clerk `publicMetadata.role`: `"superadmin"` | `"admin"` | `"user"`
- Clerk proxy middleware in API server (`/api/__clerk`) — active in production only

## i18n (Internationalization)

Full translations for **English**, **Hindi**, **Urdu** in `artifacts/ekhatha/src/lib/i18n.tsx`.
- Language switcher in navigation
- Default: Hindi
- RTL support for Urdu (sets `dir="rtl"` on `<html>`)
- Preference saved to `localStorage`

## Database

PostgreSQL (Replit managed). Tables:
- `announcements` — Panchayat notices (category, urgent flag)
- `posts` — Community posts (pending/approved/rejected status)
- `directory` — Shops, services, people
- `emergency_contacts` — Emergency numbers grouped by role
- `events` — Village events with date/location
- `job_listings` — Jobs, schemes, tuition, training

## Design System

Earthy, village-appropriate palette:
- Primary: Forest green `hsl(150, 40%, 25%)`
- Accent: Turmeric gold `hsl(43, 74%, 49%)`
- Background: Warm parchment `hsl(40, 33%, 98%)`
- Fonts: Fraunces (serif, headings) + Plus Jakarta Sans (body)

## Key Files

- `artifacts/ekhatha/src/App.tsx` — ClerkProvider + router setup
- `artifacts/ekhatha/src/lib/i18n.tsx` — Full EN/HI/UR translation context
- `artifacts/ekhatha/src/lib/useRole.ts` — Clerk role hook
- `artifacts/ekhatha/src/index.css` — Clerk layer ordering + theme vars
- `artifacts/ekhatha/src/components/navigation.tsx` — Nav with lang switcher + user menu
- `artifacts/ekhatha/src/pages/admin.tsx` — Role-gated admin panel
- `artifacts/api-server/src/middlewares/auth.ts` — requireAuth/requireAdmin/requireSuperAdmin
- `artifacts/api-server/src/middlewares/clerkProxyMiddleware.ts` — Clerk proxy (prod only)
- `artifacts/api-server/src/routes/roles.ts` — User management endpoints
- `lib/api-zod/src/index.ts` — Must export ONLY: `export * from "./generated/api"`

## Running

Workflows:
- `artifacts/api-server: API Server` — `pnpm --filter @workspace/api-server run dev`
- `artifacts/ekhatha: web` — `pnpm --filter @workspace/ekhatha run dev`

## Important Notes

- Do NOT edit `artifact.toml` directly
- Do NOT run `pnpm dev` at workspace root
- `lib/api-zod/src/index.ts` must stay as `export * from "./generated/api"` only
- After API schema changes, run: `pnpm --filter @workspace/api-spec run codegen`
- The `.env` file at `artifacts/ekhatha/.env` contains `VITE_CLERK_PUBLISHABLE_KEY` (needed for Vite to expose it to the client)
- TailwindCSS uses `optimize: false` in vite.config.ts for Clerk CSS layer compatibility
