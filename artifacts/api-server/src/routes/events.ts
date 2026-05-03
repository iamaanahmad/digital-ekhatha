import { Router } from "express";
import { db } from "@workspace/db";
import { eventsTable } from "@workspace/db";
import { eq, desc, gte } from "drizzle-orm";
import {
  ListEventsQueryParams,
  CreateEventBody,
  DeleteEventParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/events", async (req, res) => {
  const parsed = ListEventsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  const { upcoming } = parsed.data;
  let query = db.select().from(eventsTable).orderBy(desc(eventsTable.eventDate)).$dynamic();
  if (upcoming) {
    query = query.where(gte(eventsTable.eventDate, new Date()));
  }
  const rows = await query;
  return res.json(rows);
});

router.post("/events", async (req, res) => {
  const parsed = CreateEventBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  const [row] = await db.insert(eventsTable).values(parsed.data).returning();
  return res.status(201).json(row);
});

router.delete("/events/:id", async (req, res) => {
  const parsed = DeleteEventParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  await db.delete(eventsTable).where(eq(eventsTable.id, parsed.data.id));
  return res.status(204).send();
});

export default router;
