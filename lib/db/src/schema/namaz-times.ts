import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const namazTimesTable = pgTable("namaz_times", {
  id: serial("id").primaryKey(),
  fajr: text("fajr").notNull().default("4:30"),
  dhuhr: text("dhuhr").notNull().default("1:00"),
  asr: text("asr").notNull().default("4:30"),
  maghrib: text("maghrib").notNull().default("6:19"),
  isha: text("isha").notNull().default("8:15"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type NamazTimes = typeof namazTimesTable.$inferSelect;
