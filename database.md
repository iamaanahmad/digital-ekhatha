# Ekhatha Village — Database Reference

**Engine**: PostgreSQL  
**ORM**: Drizzle ORM (`drizzle-orm`)  
**Schema location**: `lib/db/src/schema/`  
**Connection**: `DATABASE_URL` environment variable  

---

## Tables

### `announcements`

Village announcements posted by admins.

| Column       | Type                     | Constraints                      |
|--------------|--------------------------|----------------------------------|
| `id`         | `serial` (PK)            | Auto-increment                   |
| `title`      | `text`                   | NOT NULL                         |
| `content`    | `text`                   | NOT NULL                         |
| `category`   | `announcement_category`  | NOT NULL, default `'general'`    |
| `is_urgent`  | `boolean`                | NOT NULL, default `false`        |
| `created_at` | `timestamp`              | NOT NULL, default `now()`        |

**Enum `announcement_category`**: `panchayat`, `electricity`, `water`, `government_scheme`, `school`, `general`

---

### `posts`

Community posts submitted by villagers, subject to admin approval.

| Column        | Type            | Constraints                       |
|---------------|-----------------|-----------------------------------|
| `id`          | `serial` (PK)   | Auto-increment                    |
| `title`       | `text`          | NOT NULL                          |
| `content`     | `text`          | NOT NULL                          |
| `category`    | `post_category` | NOT NULL                          |
| `status`      | `post_status`   | NOT NULL, default `'pending'`     |
| `author_name` | `text`          | NOT NULL                          |
| `phone`       | `text`          | nullable                          |
| `created_at`  | `timestamp`     | NOT NULL, default `now()`         |

**Enum `post_category`**: `job_needed`, `lost_found`, `help_request`, `opinion`, `marriage_event`, `news`  
**Enum `post_status`**: `pending`, `approved`, `rejected`

---

### `directory_entries`

Local businesses, services, people, and places (including the Masjid).

| Column        | Type             | Constraints                    |
|---------------|------------------|--------------------------------|
| `id`          | `serial` (PK)    | Auto-increment                 |
| `name`        | `text`           | NOT NULL                       |
| `type`        | `directory_type` | NOT NULL                       |
| `description` | `text`           | nullable                       |
| `phone`       | `text`           | nullable                       |
| `address`     | `text`           | nullable                       |
| `created_at`  | `timestamp`      | NOT NULL, default `now()`      |

**Enum `directory_type`**: `shop`, `service`, `person`, `govt_office`, `school`, `hospital`, `masjid`, `other`

---

### `emergency_contacts`

Emergency contact numbers for the village.

| Column        | Type             | Constraints                    |
|---------------|------------------|--------------------------------|
| `id`          | `serial` (PK)    | Auto-increment                 |
| `name`        | `text`           | NOT NULL                       |
| `role`        | `contact_role`   | NOT NULL                       |
| `phone`       | `text`           | NOT NULL                       |
| `description` | `text`           | nullable                       |
| `created_at`  | `timestamp`      | NOT NULL, default `now()`      |

**Enum `contact_role`**: `police`, `hospital`, `fire`, `ambulance`, `panchayat`, `flood_relief`, `other`

---

### `events`

Upcoming village events (festivals, meetings, etc.).

| Column        | Type           | Constraints                    |
|---------------|----------------|--------------------------------|
| `id`          | `serial` (PK)  | Auto-increment                 |
| `title`       | `text`         | NOT NULL                       |
| `description` | `text`         | nullable                       |
| `event_date`  | `timestamp`    | NOT NULL                       |
| `location`    | `text`         | nullable                       |
| `category`    | `event_category` | NOT NULL                     |
| `created_at`  | `timestamp`    | NOT NULL, default `now()`      |

**Enum `event_category`**: `festival`, `meeting`, `marriage`, `sports`, `cultural`, `other`

---

### `job_listings`

Jobs, government schemes, tuitions, and training opportunities.

| Column          | Type          | Constraints                    |
|-----------------|---------------|--------------------------------|
| `id`            | `serial` (PK) | Auto-increment                 |
| `title`         | `text`        | NOT NULL                       |
| `description`   | `text`        | NOT NULL                       |
| `type`          | `job_type`    | NOT NULL                       |
| `contact_name`  | `text`        | nullable                       |
| `contact_phone` | `text`        | nullable                       |
| `deadline`      | `timestamp`   | nullable                       |
| `created_at`    | `timestamp`   | NOT NULL, default `now()`      |

**Enum `job_type`**: `job`, `govt_scheme`, `tuition`, `training`

---

### `namaz_times`

Local Masjid prayer times — editable by admin from the Admin Panel.

| Column       | Type          | Constraints                    |
|--------------|---------------|--------------------------------|
| `id`         | `serial` (PK) | Auto-increment                 |
| `fajr`       | `text`        | NOT NULL, default `'4:30'`     |
| `dhuhr`      | `text`        | NOT NULL, default `'1:00'`     |
| `asr`        | `text`        | NOT NULL, default `'4:30'`     |
| `maghrib`    | `text`        | NOT NULL, default `'6:19'`     |
| `isha`       | `text`        | NOT NULL, default `'8:15'`     |
| `updated_at` | `timestamp`   | NOT NULL, default `now()`      |

> **Note**: Only one row is maintained. GET returns the single row (auto-creates with defaults if missing). PUT updates that row. Times are stored as plain strings (e.g. `"4:30"`, `"6:19 PM"`) so admins can use any format.

---

## API Endpoints (Base: `/api`)

| Method | Path                      | Auth     | Description                          |
|--------|---------------------------|----------|--------------------------------------|
| GET    | `/healthz`                | none     | Health check                         |
| GET    | `/namaz-times`            | none     | Get Masjid prayer times              |
| PUT    | `/namaz-times`            | admin    | Update prayer times                  |
| GET    | `/announcements`          | none     | List announcements                   |
| POST   | `/announcements`          | admin    | Create announcement                  |
| GET    | `/announcements/:id`      | none     | Get single announcement              |
| DELETE | `/announcements/:id`      | admin    | Delete announcement                  |
| GET    | `/posts`                  | none     | List community posts                 |
| POST   | `/posts`                  | none     | Submit a post (pending approval)     |
| PATCH  | `/posts/:id`              | admin    | Approve / reject post                |
| DELETE | `/posts/:id`              | admin    | Delete post                          |
| GET    | `/directory`              | none     | List directory entries               |
| POST   | `/directory`              | admin    | Add directory entry                  |
| DELETE | `/directory/:id`          | admin    | Delete directory entry               |
| GET    | `/emergency`              | none     | List emergency contacts              |
| POST   | `/emergency`              | admin    | Add emergency contact                |
| DELETE | `/emergency/:id`          | admin    | Delete emergency contact             |
| GET    | `/events`                 | none     | List events                          |
| POST   | `/events`                 | admin    | Create event                         |
| DELETE | `/events/:id`             | admin    | Delete event                         |
| GET    | `/jobs`                   | none     | List job listings                    |
| POST   | `/jobs`                   | admin    | Create job listing                   |
| DELETE | `/jobs/:id`               | admin    | Delete job listing                   |
| GET    | `/dashboard/summary`      | none     | Dashboard stats                      |
| GET    | `/dashboard/recent-activity` | none  | Recent activity feed                 |
| GET    | `/admin/me`               | admin    | Get current admin user info          |
| GET    | `/admin/users`            | superadmin | List all users (Clerk)             |
| POST   | `/admin/set-role`         | superadmin | Set user role in Clerk metadata    |

---

## Role System

Roles are stored in **Clerk `publicMetadata.role`**:

| Role         | Permissions                                         |
|--------------|-----------------------------------------------------|
| `user`       | Read-only, can submit community posts               |
| `admin`      | All CRUD operations, approve posts, update Namaz times |
| `superadmin` | Admin + manage user roles                          |

---

## Schema Files

```
lib/db/src/schema/
├── announcements.ts   — announcements table + enum
├── directory.ts       — directory_entries table + enum
├── emergency.ts       — emergency_contacts table + enum
├── events.ts          — events table + enum
├── jobs.ts            — job_listings table + enum
├── namaz-times.ts     — namaz_times table
├── posts.ts           — posts table + enums
└── index.ts           — re-exports all schemas
```

## Running Migrations

```bash
# Push schema changes to the database (development)
pnpm --filter @workspace/db run push

# Force push (drops conflicting constraints/enums)
pnpm --filter @workspace/db run push-force
```
