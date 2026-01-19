
import { 
  scripts, games, showcaseItems, updates, socials,
  type Script, type InsertScript,
  type Game, type InsertGame,
  type ShowcaseItem, type InsertShowcaseItem,
  type UpdatePost, type InsertUpdatePost,
  type Social, type InsertSocial
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Scripts
  getScripts(): Promise<Script[]>;
  getScript(id: number): Promise<Script | undefined>;
  createScript(script: InsertScript): Promise<Script>;
  updateScript(id: number, script: Partial<InsertScript>): Promise<Script | undefined>;
  deleteScript(id: number): Promise<boolean>;

  // Games
  getGames(): Promise<Game[]>;
  createGame(game: InsertGame): Promise<Game>;
  updateGame(id: number, game: Partial<InsertGame>): Promise<Game | undefined>;
  deleteGame(id: number): Promise<boolean>;

  // Showcase
  getShowcaseItems(): Promise<ShowcaseItem[]>;
  createShowcaseItem(item: InsertShowcaseItem): Promise<ShowcaseItem>;
  updateShowcaseItem(id: number, item: Partial<InsertShowcaseItem>): Promise<ShowcaseItem | undefined>;
  deleteShowcaseItem(id: number): Promise<boolean>;

  // Updates
  getUpdates(): Promise<UpdatePost[]>;
  createUpdate(update: InsertUpdatePost): Promise<UpdatePost>;
  updateUpdate(id: number, update: Partial<InsertUpdatePost>): Promise<UpdatePost | undefined>;
  deleteUpdate(id: number): Promise<boolean>;

  // Socials
  getSocials(): Promise<Social[]>;
  createSocial(social: InsertSocial): Promise<Social>;
  updateSocial(id: number, social: Partial<InsertSocial>): Promise<Social | undefined>;
  deleteSocial(id: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // Scripts
  async getScripts(): Promise<Script[]> {
    return await db.select().from(scripts);
  }

  async getScript(id: number): Promise<Script | undefined> {
    const [script] = await db.select().from(scripts).where(eq(scripts.id, id));
    return script;
  }

  async createScript(insertScript: InsertScript): Promise<Script> {
    const [script] = await db.insert(scripts).values(insertScript).returning();
    return script;
  }

  async updateScript(id: number, scriptUpdate: Partial<InsertScript>): Promise<Script | undefined> {
    const [updated] = await db.update(scripts).set(scriptUpdate).where(eq(scripts.id, id)).returning();
    return updated;
  }

  async deleteScript(id: number): Promise<boolean> {
    const [deleted] = await db.delete(scripts).where(eq(scripts.id, id)).returning();
    return !!deleted;
  }

  // Games
  async getGames(): Promise<Game[]> {
    return await db.select().from(games);
  }

  async createGame(insertGame: InsertGame): Promise<Game> {
    const [game] = await db.insert(games).values(insertGame).returning();
    return game;
  }

  async updateGame(id: number, gameUpdate: Partial<InsertGame>): Promise<Game | undefined> {
    const [updated] = await db.update(games).set(gameUpdate).where(eq(games.id, id)).returning();
    return updated;
  }

  async deleteGame(id: number): Promise<boolean> {
    const [deleted] = await db.delete(games).where(eq(games.id, id)).returning();
    return !!deleted;
  }

  // Showcase
  async getShowcaseItems(): Promise<ShowcaseItem[]> {
    return await db.select().from(showcaseItems);
  }

  async createShowcaseItem(insertItem: InsertShowcaseItem): Promise<ShowcaseItem> {
    const [item] = await db.insert(showcaseItems).values(insertItem).returning();
    return item;
  }

  async updateShowcaseItem(id: number, itemUpdate: Partial<InsertShowcaseItem>): Promise<ShowcaseItem | undefined> {
    const [updated] = await db.update(showcaseItems).set(itemUpdate).where(eq(showcaseItems.id, id)).returning();
    return updated;
  }

  async deleteShowcaseItem(id: number): Promise<boolean> {
    const [deleted] = await db.delete(showcaseItems).where(eq(showcaseItems.id, id)).returning();
    return !!deleted;
  }

  // Updates
  async getUpdates(): Promise<UpdatePost[]> {
    return await db.select().from(updates);
  }

  async createUpdate(insertUpdate: InsertUpdatePost): Promise<UpdatePost> {
    const [update] = await db.insert(updates).values(insertUpdate).returning();
    return update;
  }

  async updateUpdate(id: number, updateUpdate: Partial<InsertUpdatePost>): Promise<UpdatePost | undefined> {
    const [updated] = await db.update(updates).set(updateUpdate).where(eq(updates.id, id)).returning();
    return updated;
  }

  async deleteUpdate(id: number): Promise<boolean> {
    const [deleted] = await db.delete(updates).where(eq(updates.id, id)).returning();
    return !!deleted;
  }

  // Socials
  async getSocials(): Promise<Social[]> {
    return await db.select().from(socials);
  }

  async createSocial(insertSocial: InsertSocial): Promise<Social> {
    const [social] = await db.insert(socials).values(insertSocial).returning();
    return social;
  }

  async updateSocial(id: number, socialUpdate: Partial<InsertSocial>): Promise<Social | undefined> {
    const [updated] = await db.update(socials).set(socialUpdate).where(eq(socials.id, id)).returning();
    return updated;
  }

  async deleteSocial(id: number): Promise<boolean> {
    const [deleted] = await db.delete(socials).where(eq(socials.id, id)).returning();
    return !!deleted;
  }
}

export const storage = new DatabaseStorage();
