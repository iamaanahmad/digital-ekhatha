import { pgTable, serial, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const directoryTypeEnum = pgEnum("directory_type", [
  "shop",
  "service",
  "person",
]);

export const directoryTable = pgTable("directory", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: directoryTypeEnum("type").notNull(),
  category: text("category").notNull(),
  description: text("description"),
  phone: text("phone"),
  address: text("address"),
  workingHours: text("working_hours"),
  mapsLink: text("maps_link"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertDirectoryEntrySchema = createInsertSchema(directoryTable).omit({ id: true, createdAt: true });
export type InsertDirectoryEntry = z.infer<typeof insertDirectoryEntrySchema>;
export type DirectoryEntry = typeof directoryTable.$inferSelect;
