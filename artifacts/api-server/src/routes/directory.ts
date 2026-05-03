import { Router } from "express";
import { db } from "@workspace/db";
import { directoryTable } from "@workspace/db";
import { eq, desc, ilike, or } from "drizzle-orm";
import {
  ListDirectoryEntriesQueryParams,
  CreateDirectoryEntryBody,
  GetDirectoryEntryParams,
  UpdateDirectoryEntryParams,
  UpdateDirectoryEntryBody,
  DeleteDirectoryEntryParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/directory", async (req, res) => {
  const parsed = ListDirectoryEntriesQueryParams.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  const { type, search } = parsed.data;
  let query = db.select().from(directoryTable).orderBy(desc(directoryTable.createdAt)).$dynamic();
  if (type) {
    query = query.where(eq(directoryTable.type, type as typeof directoryTable.type._.data));
  }
  if (search) {
    query = query.where(
      or(
        ilike(directoryTable.name, `%${search}%`),
        ilike(directoryTable.category, `%${search}%`),
        ilike(directoryTable.description, `%${search}%`),
      )!,
    );
  }
  const rows = await query;
  return res.json(rows);
});

router.post("/directory", async (req, res) => {
  const parsed = CreateDirectoryEntryBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  const [row] = await db.insert(directoryTable).values(parsed.data).returning();
  return res.status(201).json(row);
});

router.get("/directory/:id", async (req, res) => {
  const parsed = GetDirectoryEntryParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  const [row] = await db.select().from(directoryTable).where(eq(directoryTable.id, parsed.data.id));
  if (!row) return res.status(404).json({ error: "Not found" });
  return res.json(row);
});

router.patch("/directory/:id", async (req, res) => {
  const paramsParsed = UpdateDirectoryEntryParams.safeParse({ id: Number(req.params.id) });
  if (!paramsParsed.success) {
    return res.status(400).json({ error: paramsParsed.error.issues });
  }
  const bodyParsed = UpdateDirectoryEntryBody.safeParse(req.body);
  if (!bodyParsed.success) {
    return res.status(400).json({ error: bodyParsed.error.issues });
  }
  const [row] = await db
    .update(directoryTable)
    .set(bodyParsed.data)
    .where(eq(directoryTable.id, paramsParsed.data.id))
    .returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  return res.json(row);
});

router.delete("/directory/:id", async (req, res) => {
  const parsed = DeleteDirectoryEntryParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  await db.delete(directoryTable).where(eq(directoryTable.id, parsed.data.id));
  return res.status(204).send();
});

export default router;
