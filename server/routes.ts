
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

  // Executors
  app.get("/api/executors", async (_req, res) => {
    const executors = await storage.getExecutors();
    res.json(executors);
  });

  // Admin CRUD operations
  app.post("/api/admin/executors", async (req, res) => {
    const executor = await storage.createExecutor(req.body);
    res.json(executor);
  });

  app.patch("/api/admin/executors/:id", async (req, res) => {
    const executor = await storage.updateExecutor(Number(req.params.id), req.body);
    res.json(executor);
  });

  app.delete("/api/admin/executors/:id", async (req, res) => {
    const success = await storage.deleteExecutor(Number(req.params.id));
    res.json({ success });
  });

  app.post("/api/admin/scripts", async (req, res) => {
    const script = await storage.createScript(req.body);
    res.json(script);
  });

  app.patch("/api/admin/scripts/:id", async (req, res) => {
    const script = await storage.updateScript(Number(req.params.id), req.body);
    res.json(script);
  });

  app.delete("/api/admin/scripts/:id", async (req, res) => {
    const success = await storage.deleteScript(Number(req.params.id));
    res.json({ success });
  });

  app.post("/api/admin/games", async (req, res) => {
    const game = await storage.createGame(req.body);
    res.json(game);
  });

  app.patch("/api/admin/games/:id", async (req, res) => {
    const game = await storage.updateGame(Number(req.params.id), req.body);
    res.json(game);
  });

  app.delete("/api/admin/games/:id", async (req, res) => {
    const success = await storage.deleteGame(Number(req.params.id));
    res.json({ success });
  });

  app.post("/api/admin/showcase", async (req, res) => {
    const item = await storage.createShowcaseItem(req.body);
    res.json(item);
  });

  app.patch("/api/admin/showcase/:id", async (req, res) => {
    const item = await storage.updateShowcaseItem(Number(req.params.id), req.body);
    res.json(item);
  });

  app.delete("/api/admin/showcase/:id", async (req, res) => {
    const success = await storage.deleteShowcaseItem(Number(req.params.id));
    res.json({ success });
  });

  app.post("/api/admin/updates", async (req, res) => {
    const update = await storage.createUpdate(req.body);
    res.json(update);
  });

  app.patch("/api/admin/updates/:id", async (req, res) => {
    const update = await storage.updateUpdate(Number(req.params.id), req.body);
    res.json(update);
  });

  app.delete("/api/admin/updates/:id", async (req, res) => {
    const success = await storage.deleteUpdate(Number(req.params.id));
    res.json({ success });
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  // Check if we need to seed
  const existingScripts = await storage.getScripts();
  const existingSocials = await storage.getSocials();
  
  if (existingScripts.length === 0 || existingSocials.length === 0) {
    console.log("Seeding database...");

    // Seed Scripts
    if (existingScripts.length === 0) {
      const scriptData = [
      {
        title: "FF2",
        description: "Premium script for FF2. Optimized and safe.",
        content: "loadstring(game:HttpGet(\"https://api.junkie-development.de/api/v1/luascripts/public/6448a11f7f4030529fb16498d4fccbea5625d689df2628fa08ebf62b941c760b/download\"))()",
        isFeatured: true
      },
      {
        title: "Universe Football",
        description: "Premium script for Universe Football. Optimized and safe.",
        content: "loadstring(game:HttpGet(\"https://api.junkie-development.de/api/v1/luascripts/public/6448a11f7f4030529fb16498d4fccbea5625d689df2628fa08ebf62b941c760b/download\"))()",
        isFeatured: false
      },
      {
        title: "Untitled Boxing Game",
        description: "Premium script for Untitled Boxing Game. Optimized and safe.",
        content: "script_key=\"PUT UR KEY IN HERE\";\nloadstring(game:HttpGet(\"https://api.luarmor.net/files/v3/loaders/281e3549d77ad146fff9e409722b6140.lua\"))()",
        isFeatured: false,
        keyUrl: "https://ads.luarmor.net/get_key?for=Axiom_Free-WWpmeeSuZLZm"
      },
      {
        title: "AI External Cheat",
        description: "Download the AI External Cheat. This will open in a new tab.",
        content: "https://www.dropbox.com/scl/fi/j0spstf9y7s4dnnadl8r3/AI-Cheat.zip?rlkey=amcwsaai36m8ipddm33ypkz7c&st=axg5pqx7&dl=0",
        isFeatured: false
      },
      {
        title: "Motion Basketball",
        description: "Premium script for Motion Basketball. Optimized and safe.",
        content: "script_key=\"PUT UR KEY IN HERE\";\nloadstring(game:HttpGet(\"https://api.luarmor.net/files/v3/loaders/281e3549d77ad146fff9e409722b6140.lua\"))()",
        isFeatured: false,
        keyUrl: "https://ads.luarmor.net/get_key?for=Axiom_Free-WWpmeeSuZLZm"
      },
      {
        title: "Arcade Basketball",
        description: "Premium script for Arcade Basketball. Optimized and safe.",
        content: "script_key=\"PUT UR KEY IN HERE\";\nloadstring(game:HttpGet(\"https://api.luarmor.net/files/v3/loaders/281e3549d77ad146fff9e409722b6140.lua\"))()",
        isFeatured: false,
        keyUrl: "https://ads.luarmor.net/get_key?for=Axiom_Free-WWpmeeSuZLZm"
      },
      {
        title: "Flag Football",
        description: "Premium script for Flag Football. Optimized and safe.",
        content: "script_key=\"PUT UR KEY IN HERE\";\nloadstring(game:HttpGet(\"https://api.luarmor.net/files/v3/loaders/281e3549d77ad146fff9e409722b6140.lua\"))()",
        isFeatured: false,
        keyUrl: "https://ads.luarmor.net/get_key?for=Axiom_Free-WWpmeeSuZLZm"
      },
      {
        title: "Playground Basketball",
        description: "Premium script for Playground Basketball. Optimized and safe.",
        content: "loadstring(game:HttpGet(\"https://api.luarmor.net/files/v3/loaders/48b4a3972478e6a2a5beb8aaa5645e11.lua\"))()",
        isFeatured: false
      },
      {
        title: "FPS Flick",
        description: "Premium script for FPS Flick. Optimized and safe.",
        content: "loadstring(game:HttpGet(\"https://nobulem.wtf/loader.lua\"))()",
        isFeatured: false
      },
      {
        title: "Football Duels",
        description: "Premium script for Football Duels. Optimized and safe.",
        content: "loadstring(game:HttpGet(\"https://api.luarmor.net/files/v3/loaders/f83f980c9cc3ad0cc473f5a26a8acf55.lua\"))()",
        isFeatured: false
      },
      {
        title: "Football Legends",
        description: "Premium script for Football Legends. Optimized and safe.",
        content: "loadstring(game:HttpGet(\"https://api.junkie-development.de/api/v1/luascripts/public/6448a11f7f4030529fb16498d4fccbea5625d689df2628fa08ebf62b941c760b/download\"))()",
        isFeatured: false
      }
    ];

    const scriptsWithKeys = [
      "FF2",
      "FPS Flick",
      "Universe Football",
      "Football Legends",
      "Untitled Boxing Game",
      "Motion Basketball",
      "Arcade Basketball",
      "Flag Football"
    ];

    for (const data of scriptData) {
      await storage.createScript({
        ...data,
        downloadUrl: "#",
        requiresKey: scriptsWithKeys.includes(data.title)
      });
    }
    }

    // Seed Games
    if ((await storage.getGames()).length === 0) {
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
    }

    // Seed Showcase
    if ((await storage.getShowcaseItems()).length === 0) {
    const showcaseData = [
      {
        title: "FF2",
        description: "Watch the FF2 script in action.",
        mediaUrl: "https://www.youtube.com/watch?v=xnPy_Cjx8qM&t=81s",
        author: "Moonkk"
      },
      {
        title: "AI External Cheat",
        description: "Showcase of the AI External Cheat.",
        mediaUrl: "https://www.youtube.com/watch?v=CMQWjAqprME&t=204s",
        author: "Moonkk"
      },
      {
        title: "Untitled Boxing Game",
        description: "Untitled Boxing Game script gameplay.",
        mediaUrl: "https://www.youtube.com/watch?v=98rioOYWRKA&t=80s",
        author: "Moonkk"
      },
      {
        title: "FPS Flick",
        description: "FPS Flick showcase and setup.",
        mediaUrl: "https://www.youtube.com/watch?v=98rioOYWRKA&t=80s",
        author: "Moonkk"
      },
      {
        title: "NFL Universe",
        description: "NFL Universe script demonstration.",
        mediaUrl: "https://youtu.be/OJ6e7S7DQhw",
        author: "Moonkk"
      }
    ];

    for (const item of showcaseData) {
      await storage.createShowcaseItem(item);
    }
    }

    // Seed Updates
    // No updates currently.
    
    // Seed Socials
    if (existingSocials.length === 0) {
    await storage.createSocial({
      name: "Discord",
      url: "https://discord.gg/sVbVSRPx2S",
      icon: "SiDiscord"
    });
     await storage.createSocial({
      name: "YouTube",
      url: "https://www.youtube.com/@moonkkgamer",
      icon: "SiYoutube"
    });
    }

    console.log("Database seeded successfully!");
  }
}
