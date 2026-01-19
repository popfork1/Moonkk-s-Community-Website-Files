import { motion } from "framer-motion";
import { ExternalLink, Gift, Tag } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { useGames } from "@/hooks/use-data";
import { Skeleton } from "@/components/ui/skeleton";

export default function Games() {
  const steps = [
    {
      title: "1. Download Steam Tools",
      desc: "Download the necessary Steam tools application. Make sure to download the setup file and not the portable one.",
      link: "https://www.steamtools.net/download",
      linkText: "Download Steam Tools"
    },
    {
      title: "2. Get Game ID",
      desc: "Go to SteamDB, search for your desired game, and copy its unique App ID.",
      link: "https://steamdb.info/",
      linkText: "Search SteamDB"
    },
    {
      title: "3. Generate Download",
      desc: "Visit Fares.top, enter the Game ID in the bar, click download, and follow the on-screen steps.",
      link: "https://fares.top/",
      linkText: "Go to Fares.top"
    },
    {
      title: "4. Install Files",
      desc: "Unzip the downloaded files and drag them onto the Steam icon at the top of the Steam Tools application.",
      details: "It should say 'copying'. Once finished, right-click and restart Steam."
    },
    {
      title: "5. Play Game",
      desc: "Open your Steam library. The game should now be available for download and play.",
      details: "Enjoy your free game!"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <PageHeader 
        title="Free Steam Games" 
        description="Follow this tutorial to unlock and play your favorite Steam games for free." 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative p-8 rounded-2xl bg-card border border-white/10 hover:border-secondary/50 transition-all hover:shadow-[0_0_30px_-10px_rgba(6,182,212,0.3)] flex flex-col h-full"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary text-xl font-bold border border-secondary/20 group-hover:bg-secondary/20 transition-colors">
                {idx + 1}
              </div>
              <h3 className="text-xl font-bold text-white font-display group-hover:text-glow transition-all">
                {step.title}
              </h3>
            </div>
            
            <p className="text-gray-300 leading-relaxed mb-6 flex-grow">
              {step.desc}
            </p>

            {step.details && (
              <p className="text-sm text-gray-500 italic mb-6">
                {step.details}
              </p>
            )}

            {step.link && (
              <a
                href={step.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-secondary/10 hover:bg-secondary/20 text-secondary font-semibold transition-all border border-secondary/20 hover:border-secondary/40 group/btn"
              >
                {step.linkText}
                <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
