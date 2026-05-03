import { Router } from "express";
import { db } from "@workspace/db";
import { announcementsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import {
  ListAnnouncementsQueryParams,
  CreateAnnouncementBody,
  GetAnnouncementParams,
  DeleteAnnouncementParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/announcements", async (req, res) => {
  const parsed = ListAnnouncementsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  const { category, limit } = parsed.data;
  let query = db.select().from(announcementsTable).orderBy(desc(announcementsTable.createdAt)).$dynamic();
  if (category) {
    query = query.where(eq(announcementsTable.category, category as typeof announcementsTable.category._.data));
  }
  const rows = await query.limit(limit ?? 20);
  return res.json(rows.map((r) => ({ ...r, isUrgent: r.isUrgent })));
});

router.post("/announcements", async (req, res) => {
  const parsed = CreateAnnouncementBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  const [row] = await db.insert(announcementsTable).values(parsed.data).returning();
  return res.status(201).json(row);
});

router.get("/announcements/:id", async (req, res) => {
  const parsed = GetAnnouncementParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  const [row] = await db.select().from(announcementsTable).where(eq(announcementsTable.id, parsed.data.id));
  if (!row) return res.status(404).json({ error: "Not found" });
  return res.json(row);
});

router.delete("/announcements/:id", async (req, res) => {
  const parsed = DeleteAnnouncementParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  await db.delete(announcementsTable).where(eq(announcementsTable.id, parsed.data.id));
  return res.status(204).send();
});

export default router;
