import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

// ============================================
// Scripts Hooks
// ============================================
export function useScripts() {
  return useQuery({
    queryKey: [api.scripts.list.path],
    queryFn: async () => {
      const res = await fetch(api.scripts.list.path);
      if (!res.ok) throw new Error("Failed to fetch scripts");
      return api.scripts.list.responses[200].parse(await res.json());
    },
  });
}

export function useScript(id: number) {
  return useQuery({
    queryKey: [api.scripts.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.scripts.get.path, { id });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch script");
      return api.scripts.get.responses[200].parse(await res.json());
    },
  });
}

// ============================================
// Games Hooks
// ============================================
export function useGames() {
  return useQuery({
    queryKey: [api.games.list.path],
    queryFn: async () => {
      const res = await fetch(api.games.list.path);
      if (!res.ok) throw new Error("Failed to fetch games");
      return api.games.list.responses[200].parse(await res.json());
    },
  });
}

// ============================================
// Showcase Hooks
// ============================================
export function useShowcase() {
  return useQuery({
    queryKey: [api.showcase.list.path],
    queryFn: async () => {
      const res = await fetch(api.showcase.list.path);
      if (!res.ok) throw new Error("Failed to fetch showcase items");
      return api.showcase.list.responses[200].parse(await res.json());
    },
  });
}

// ============================================
// Updates Hooks
// ============================================
export function useUpdates() {
  return useQuery({
    queryKey: [api.updates.list.path],
    queryFn: async () => {
      const res = await fetch(api.updates.list.path);
      if (!res.ok) throw new Error("Failed to fetch updates");
      return api.updates.list.responses[200].parse(await res.json());
    },
  });
}

// ============================================
// Socials Hooks
// ============================================
export function useSocials() {
  return useQuery({
    queryKey: [api.socials.list.path],
    queryFn: async () => {
      const res = await fetch(api.socials.list.path);
      if (!res.ok) throw new Error("Failed to fetch socials");
      return api.socials.list.responses[200].parse(await res.json());
    },
  });
}
