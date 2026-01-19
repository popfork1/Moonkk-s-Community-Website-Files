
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

  // Games
  getGames(): Promise<Game[]>;
  createGame(game: InsertGame): Promise<Game>;

  // Showcase
  getShowcaseItems(): Promise<ShowcaseItem[]>;
  createShowcaseItem(item: InsertShowcaseItem): Promise<ShowcaseItem>;

  // Updates
  getUpdates(): Promise<UpdatePost[]>;
  createUpdate(update: InsertUpdatePost): Promise<UpdatePost>;

  // Socials
  getSocials(): Promise<Social[]>;
  createSocial(social: InsertSocial): Promise<Social>;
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

  // Games
  async getGames(): Promise<Game[]> {
    return await db.select().from(games);
  }

  async createGame(insertGame: InsertGame): Promise<Game> {
    const [game] = await db.insert(games).values(insertGame).returning();
    return game;
  }

  // Showcase
  async getShowcaseItems(): Promise<ShowcaseItem[]> {
    return await db.select().from(showcaseItems);
  }

  async createShowcaseItem(insertItem: InsertShowcaseItem): Promise<ShowcaseItem> {
    const [item] = await db.insert(showcaseItems).values(insertItem).returning();
    return item;
  }

  // Updates
  async getUpdates(): Promise<UpdatePost[]> {
    return await db.select().from(updates);
  }

  async createUpdate(insertUpdate: InsertUpdatePost): Promise<UpdatePost> {
    const [update] = await db.insert(updates).values(insertUpdate).returning();
    return update;
  }

  // Socials
  async getSocials(): Promise<Social[]> {
    return await db.select().from(socials);
  }

  async createSocial(insertSocial: InsertSocial): Promise<Social> {
    const [social] = await db.insert(socials).values(insertSocial).returning();
    return social;
  }
}

export const storage = new DatabaseStorage();
