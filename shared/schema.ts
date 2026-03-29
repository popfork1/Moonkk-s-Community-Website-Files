
import { pgTable, text, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

export const executors = pgTable("executors", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  isPaid: boolean("is_paid").default(false),
  discordUrl: text("discord_url"),
  websiteUrl: text("website_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const scripts = pgTable("scripts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  content: text("content"), // The actual script code or instructions
  downloadUrl: text("download_url"),
  isFeatured: boolean("is_featured").default(false),
  requiresKey: boolean("requires_key").default(true),
  status: text("status").default("up"), // "up" or "down"
  keyUrl: text("key_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const showcaseItems = pgTable("showcase_items", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  mediaUrl: text("media_url").notNull(), // Image or Video URL
  scriptUrl: text("script_url"), // Link to script or download
  author: text("author"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const updates = pgTable("updates", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  version: text("version"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const socials = pgTable("socials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  url: text("url").notNull(),
  icon: text("icon"), // Lucide icon name or similar
  createdAt: timestamp("created_at").defaultNow(),
});

// === SCHEMAS ===

export const insertScriptSchema = createInsertSchema(scripts).omit({ id: true, createdAt: true });
export const insertShowcaseItemSchema = createInsertSchema(showcaseItems).omit({ id: true, createdAt: true });
export const insertUpdateSchema = createInsertSchema(updates).omit({ id: true, createdAt: true });
export const insertSocialSchema = createInsertSchema(socials).omit({ id: true, createdAt: true });
export const insertExecutorSchema = createInsertSchema(executors).omit({ id: true, createdAt: true });

// === TYPES ===

export type Script = typeof scripts.$inferSelect;
export type InsertScript = z.infer<typeof insertScriptSchema>;

export type ShowcaseItem = typeof showcaseItems.$inferSelect;
export type InsertShowcaseItem = z.infer<typeof insertShowcaseItemSchema>;

export type UpdatePost = typeof updates.$inferSelect;
export type InsertUpdatePost = z.infer<typeof insertUpdateSchema>;

export type Social = typeof socials.$inferSelect;
export type InsertSocial = z.infer<typeof insertSocialSchema>;

export type Executor = typeof executors.$inferSelect;
export type InsertExecutor = z.infer<typeof insertExecutorSchema>;
