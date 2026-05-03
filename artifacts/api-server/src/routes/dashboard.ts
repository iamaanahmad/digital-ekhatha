import { Router } from "express";
import { db } from "@workspace/db";
import {
  announcementsTable,
  postsTable,
  directoryTable,
  emergencyContactsTable,
  eventsTable,
  jobListingsTable,
} from "@workspace/db";
import { eq, count, gte, desc } from "drizzle-orm";

const router = Router();

router.get("/dashboard/summary", async (req, res) => {
  const [annCount] = await db.select({ total: count() }).from(announcementsTable);
  const [urgentCount] = await db
    .select({ total: count() })
    .from(announcementsTable)
    .where(eq(announcementsTable.isUrgent, true));
  const [pendingPosts] = await db
    .select({ total: count() })
    .from(postsTable)
    .where(eq(postsTable.status, "pending"));
  const [approvedPosts] = await db
    .select({ total: count() })
    .from(postsTable)
    .where(eq(postsTable.status, "approved"));
  const [dirCount] = await db.select({ total: count() }).from(directoryTable);
  const [emergencyCount] = await db.select({ total: count() }).from(emergencyContactsTable);
  const [upcomingEvents] = await db
    .select({ total: count() })
    .from(eventsTable)
    .where(gte(eventsTable.eventDate, new Date()));
  const [jobCount] = await db.select({ total: count() }).from(jobListingsTable);

  return res.json({
    totalAnnouncements: annCount?.total ?? 0,
    urgentAnnouncements: urgentCount?.total ?? 0,
    pendingPosts: pendingPosts?.total ?? 0,
    approvedPosts: approvedPosts?.total ?? 0,
    totalDirectoryEntries: dirCount?.total ?? 0,
    upcomingEvents: upcomingEvents?.total ?? 0,
    totalEmergencyContacts: emergencyCount?.total ?? 0,
    totalJobListings: jobCount?.total ?? 0,
  });
});

router.get("/dashboard/recent-activity", async (req, res) => {
  const [announcements, posts, events, jobs] = await Promise.all([
    db.select().from(announcementsTable).orderBy(desc(announcementsTable.createdAt)).limit(5),
    db
      .select()
      .from(postsTable)
      .where(eq(postsTable.status, "approved"))
      .orderBy(desc(postsTable.createdAt))
      .limit(5),
    db.select().from(eventsTable).orderBy(desc(eventsTable.createdAt)).limit(3),
    db.select().from(jobListingsTable).orderBy(desc(jobListingsTable.createdAt)).limit(3),
  ]);

  const activity = [
    ...announcements.map((a) => ({
      id: `ann-${a.id}`,
      type: "announcement" as const,
      title: a.title,
      description: a.content.substring(0, 100),
      createdAt: a.createdAt,
    })),
    ...posts.map((p) => ({
      id: `post-${p.id}`,
      type: "post" as const,
      title: p.title,
      description: p.content.substring(0, 100),
      createdAt: p.createdAt,
    })),
    ...events.map((e) => ({
      id: `event-${e.id}`,
      type: "event" as const,
      title: e.title,
      description: e.description?.substring(0, 100) ?? null,
      createdAt: e.createdAt,
    })),
    ...jobs.map((j) => ({
      id: `job-${j.id}`,
      type: "job" as const,
      title: j.title,
      description: j.description.substring(0, 100),
      createdAt: j.createdAt,
    })),
  ];

  activity.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return res.json(activity.slice(0, 15));
});

export default router;
