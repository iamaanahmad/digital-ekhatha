import { Router } from "express";
import { db, namazTimesTable } from "@workspace/db";
import { requireAdmin } from "../middlewares/auth";

const router = Router();

router.get("/namaz-times", async (req, res) => {
  const rows = await db.select().from(namazTimesTable).limit(1);
  if (rows.length === 0) {
    const [row] = await db.insert(namazTimesTable).values({}).returning();
    return res.json(row);
  }
  return res.json(rows[0]);
});

router.put("/namaz-times", requireAdmin, async (req, res) => {
  const { fajr, dhuhr, asr, maghrib, isha } = req.body as {
    fajr?: string; dhuhr?: string; asr?: string; maghrib?: string; isha?: string;
  };
  const rows = await db.select().from(namazTimesTable).limit(1);
  if (rows.length === 0) {
    const [row] = await db.insert(namazTimesTable).values({ fajr, dhuhr, asr, maghrib, isha }).returning();
    return res.json(row);
  }
  const { sql, eq } = await import("drizzle-orm");
  const [updated] = await db
    .update(namazTimesTable)
    .set({
      ...(fajr !== undefined && { fajr }),
      ...(dhuhr !== undefined && { dhuhr }),
      ...(asr !== undefined && { asr }),
      ...(maghrib !== undefined && { maghrib }),
      ...(isha !== undefined && { isha }),
      updatedAt: new Date(),
    })
    .where(eq(namazTimesTable.id, rows[0].id))
    .returning();
  return res.json(updated);
});

export default router;
