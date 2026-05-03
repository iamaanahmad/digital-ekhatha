import { pgTable, serial, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const postCategoryEnum = pgEnum("post_category", [
  "job_needed",
  "lost_found",
  "help_request",
  "opinion",
  "marriage_event",
  "news",
]);

export const postStatusEnum = pgEnum("post_status", [
  "pending",
  "approved",
  "rejected",
]);

export const postsTable = pgTable("posts", {
  id: serial("id").primaryKey(),
  authorName: text("author_name").notNull(),
  authorPhone: text("author_phone"),
  title: text("title").notNull(),
  content: text("content").notNull(),
  category: postCategoryEnum("category").notNull(),
  status: postStatusEnum("status").notNull().default("pending"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertPostSchema = createInsertSchema(postsTable).omit({ id: true, createdAt: true, status: true });
export type InsertPost = z.infer<typeof insertPostSchema>;
export type Post = typeof postsTable.$inferSelect;
