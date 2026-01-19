import { motion } from "framer-motion";
import { ExternalLink, Gift, Tag } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { useGames } from "@/hooks/use-data";
import { Skeleton } from "@/components/ui/skeleton";

export default function Games() {
  const { data: games, isLoading } = useGames();

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <PageHeader 
        title="Free Steam Games" 
        description="Limited time offers and permanently free steam games you shouldn't miss." 
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 p-6 rounded-2xl bg-secondary/5 border border-secondary/20 backdrop-blur-sm"
      >
        <h2 className="text-2xl font-bold text-white mb-4 font-display">How to Get Free Steam Games</h2>
        <div className="space-y-4 text-gray-300">
          <p className="flex items-start gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-secondary text-xs font-bold">1</span>
            <span>Check this page regularly for limited-time offers and permanently free titles.</span>
          </p>
          <p className="flex items-start gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-secondary text-xs font-bold">2</span>
            <span>Click the "Claim Now" button on any game to be redirected to its Steam store page.</span>
          </p>
          <p className="flex items-start gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-secondary text-xs font-bold">3</span>
            <span>Log in to your Steam account and click "Add to Library" or "Play Game" to claim it permanently.</span>
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <a href="https://store.steampowered.com/genre/Free%20to%20Play/" target="_blank" rel="noopener noreferrer" className="text-sm text-secondary hover:underline flex items-center gap-1">
              Browse Steam Free-to-Play <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://steamdb.info/upcoming/free/" target="_blank" rel="noopener noreferrer" className="text-sm text-secondary hover:underline flex items-center gap-1">
              SteamDB Free Promotions <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </motion.div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-80 rounded-2xl bg-card/50" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {games?.map((game, idx) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="group overflow-hidden rounded-2xl bg-card border border-white/10 hover:border-secondary/50 transition-all hover:shadow-[0_0_30px_-10px_rgba(6,182,212,0.3)]"
            >
              <div className="relative aspect-video overflow-hidden">
                {game.imageUrl ? (
                  <img 
                    src={game.imageUrl} 
                    alt={game.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full bg-secondary/10 flex items-center justify-center">
                    <Gift className="w-12 h-12 text-secondary" />
                  </div>
                )}
                {game.isFree && (
                  <div className="absolute top-3 left-3 px-3 py-1 bg-green-500 text-black text-xs font-bold rounded-full shadow-lg">
                    FREE
                  </div>
                )}
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-2 font-display line-clamp-1" title={game.title}>
                  {game.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {game.description}
                </p>

                <a
                  href={game.steamUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-secondary/10 hover:bg-secondary/20 text-secondary font-semibold transition-colors border border-secondary/20 hover:border-secondary/40"
                >
                  <Tag className="w-4 h-4" />
                  Claim Now <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
