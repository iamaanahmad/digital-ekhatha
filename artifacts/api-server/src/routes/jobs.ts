import { Router } from "express";
import { db } from "@workspace/db";
import { jobListingsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import {
  ListJobListingsQueryParams,
  CreateJobListingBody,
  DeleteJobListingParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/jobs", async (req, res) => {
  const parsed = ListJobListingsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  const { type } = parsed.data;
  let query = db.select().from(jobListingsTable).orderBy(desc(jobListingsTable.createdAt)).$dynamic();
  if (type) {
    query = query.where(eq(jobListingsTable.type, type as typeof jobListingsTable.type._.data));
  }
  const rows = await query;
  return res.json(rows);
});

router.post("/jobs", async (req, res) => {
  const parsed = CreateJobListingBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  const [row] = await db.insert(jobListingsTable).values(parsed.data).returning();
  return res.status(201).json(row);
});

router.delete("/jobs/:id", async (req, res) => {
  const parsed = DeleteJobListingParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  await db.delete(jobListingsTable).where(eq(jobListingsTable.id, parsed.data.id));
  return res.status(204).send();
});

export default router;
