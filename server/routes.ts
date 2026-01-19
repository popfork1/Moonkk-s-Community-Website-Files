
import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Scripts
  app.get(api.scripts.list.path, async (_req, res) => {
    const scripts = await storage.getScripts();
    res.json(scripts);
  });

  app.get(api.scripts.get.path, async (req, res) => {
    const script = await storage.getScript(Number(req.params.id));
    if (!script) {
      return res.status(404).json({ message: "Script not found" });
    }
    res.json(script);
  });

  // Games
  app.get(api.games.list.path, async (_req, res) => {
    const games = await storage.getGames();
    res.json(games);
  });

  // Showcase
  app.get(api.showcase.list.path, async (_req, res) => {
    const items = await storage.getShowcaseItems();
    res.json(items);
  });

  // Updates
  app.get(api.updates.list.path, async (_req, res) => {
    const updates = await storage.getUpdates();
    res.json(updates);
  });

  // Socials
  app.get(api.socials.list.path, async (_req, res) => {
    const socials = await storage.getSocials();
    res.json(socials);
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  // Check if we need to seed
  const existingScripts = await storage.getScripts();
  if (existingScripts.length === 0) {
    console.log("Seeding database...");

    // Seed Scripts
    const scriptTitles = [
      "FF2",
      "Universe Football",
      "Untitled Boxing Game",
      "AI External Cheat",
      "Motion Basketball",
      "Arcade Basketball",
      "Flag Football",
      "Playground Basketball",
      "FPS Flick",
      "Football Duels",
      "Football Legends"
    ];

    for (const title of scriptTitles) {
      await storage.createScript({
        title,
        description: `Premium script for ${title}. Optimized and safe.`,
        content: "-- Script code coming soon",
        downloadUrl: "#",
        isFeatured: title === "FF2"
      });
    }

    // Seed Games
    await storage.createGame({
      title: "Team Fortress 2",
      description: "One of the most popular action games of all time.",
      imageUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/440/header.jpg",
      steamUrl: "https://store.steampowered.com/app/440/Team_Fortress_2/",
      isFree: true
    });
    await storage.createGame({
      title: "Counter-Strike 2",
      description: "For over two decades, Counter-Strike has offered an elite competitive experience.",
      imageUrl: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/header.jpg",
      steamUrl: "https://store.steampowered.com/app/730/CounterStrike_2/",
      isFree: true
    });

    // Seed Showcase
    await storage.createShowcaseItem({
      title: "Epic Clip #1",
      description: "Insane clutch by Moonkk",
      mediaUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2670",
      author: "Moonkk"
    });
     await storage.createShowcaseItem({
      title: "Community Setup",
      description: "Best gaming setup in the server",
      mediaUrl: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=2642",
      author: "Member123"
    });

    // Seed Updates
    await storage.createUpdate({
      title: "Website Launch",
      content: "Welcome to the new official Moonkk Community website! Check out our scripts and free games.",
      version: "v1.0.1 (Latest Refresh)"
    });

    // Seed Socials
    await storage.createSocial({
      name: "Discord",
      url: "https://discord.gg/sVbVSRPx2S",
      icon: "SiDiscord"
    });
     await storage.createSocial({
      name: "YouTube",
      url: "https://youtube.com",
      icon: "SiYoutube"
    });

    console.log("Database seeded successfully!");
  }
}
