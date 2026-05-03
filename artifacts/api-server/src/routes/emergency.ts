import { Router } from "express";
import { db } from "@workspace/db";
import { emergencyContactsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import {
  CreateEmergencyContactBody,
  DeleteEmergencyContactParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/emergency", async (req, res) => {
  const rows = await db.select().from(emergencyContactsTable).orderBy(desc(emergencyContactsTable.createdAt));
  return res.json(rows);
});

router.post("/emergency", async (req, res) => {
  const parsed = CreateEmergencyContactBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  const [row] = await db.insert(emergencyContactsTable).values(parsed.data).returning();
  return res.status(201).json(row);
});

router.delete("/emergency/:id", async (req, res) => {
  const parsed = DeleteEmergencyContactParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues });
  }
  await db.delete(emergencyContactsTable).where(eq(emergencyContactsTable.id, parsed.data.id));
  return res.status(204).send();
});

export default router;
