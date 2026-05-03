import { Router } from "express";
import { db } from "@workspace/db";
import { postsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import {
  ListPostsQueryParams,
  CreatePostBody,
  GetPostParams,
  UpdatePostStatusParams,
  UpdatePostStatusBody,
  DeletePostParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/posts", async (req, res) => {
  const parsed = ListPostsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  const { status, category, limit } = parsed.data;
  let query = db.select().from(postsTable).orderBy(desc(postsTable.createdAt)).$dynamic();
  if (status) {
    query = query.where(eq(postsTable.status, status as typeof postsTable.status._.data));
  }
  if (category) {
    query = query.where(eq(postsTable.category, category as typeof postsTable.category._.data));
  }
  const rows = await query.limit(limit ?? 20);
  return res.json(rows);
});

router.post("/posts", async (req, res) => {
  const parsed = CreatePostBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  const [row] = await db.insert(postsTable).values({ ...parsed.data, status: "pending" }).returning();
  return res.status(201).json(row);
});

router.get("/posts/:id", async (req, res) => {
  const parsed = GetPostParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  const [row] = await db.select().from(postsTable).where(eq(postsTable.id, parsed.data.id));
  if (!row) return res.status(404).json({ error: "Not found" });
  return res.json(row);
});

router.patch("/posts/:id", async (req, res) => {
  const paramsParsed = UpdatePostStatusParams.safeParse({ id: Number(req.params.id) });
  if (!paramsParsed.success) {
    return res.status(400).json({ error: paramsParsed.error.issues });
  }
  const bodyParsed = UpdatePostStatusBody.safeParse(req.body);
  if (!bodyParsed.success) {
    return res.status(400).json({ error: bodyParsed.error.issues });
  }
  const [row] = await db
    .update(postsTable)
    .set({ status: bodyParsed.data.status as typeof postsTable.status._.data })
    .where(eq(postsTable.id, paramsParsed.data.id))
    .returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  return res.json(row);
});

router.delete("/posts/:id", async (req, res) => {
  const parsed = DeletePostParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  await db.delete(postsTable).where(eq(postsTable.id, parsed.data.id));
  return res.status(204).send();
});

export default router;
