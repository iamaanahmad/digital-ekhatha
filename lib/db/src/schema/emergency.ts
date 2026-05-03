import { pgTable, serial, text, boolean, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const emergencyRoleEnum = pgEnum("emergency_role", [
  "doctor",
  "ambulance",
  "police",
  "blood_donor",
  "electrician",
  "other",
]);

export const emergencyContactsTable = pgTable("emergency_contacts", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: emergencyRoleEnum("role").notNull(),
  phone: text("phone").notNull(),
  description: text("description"),
  isBloodDonor: boolean("is_blood_donor").default(false),
  bloodGroup: text("blood_group"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertEmergencyContactSchema = createInsertSchema(emergencyContactsTable).omit({ id: true, createdAt: true });
export type InsertEmergencyContact = z.infer<typeof insertEmergencyContactSchema>;
export type EmergencyContact = typeof emergencyContactsTable.$inferSelect;
