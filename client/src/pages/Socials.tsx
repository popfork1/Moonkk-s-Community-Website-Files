import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { useSocials } from "@/hooks/use-data";
import { Skeleton } from "@/components/ui/skeleton";
import { SiDiscord, SiGithub, SiTwitter, SiYoutube, SiTwitch } from "react-icons/si";
import { Link as LinkIcon, ExternalLink } from "lucide-react";
import React from "react";

// Icon mapping helper
const getIcon = (iconName: string | null) => {
  if (!iconName) return LinkIcon;
  const name = iconName.toLowerCase();
  if (name.includes('discord')) return SiDiscord;
  if (name.includes('github')) return SiGithub;
  if (name.includes('twitter') || name.includes('x')) return SiTwitter;
  if (name.includes('youtube')) return SiYoutube;
  if (name.includes('twitch')) return SiTwitch;
  return LinkIcon;
};

// Color mapping helper
const getColor = (iconName: string | null) => {
  if (!iconName) return "group-hover:text-white";
  const name = iconName.toLowerCase();
  if (name.includes('discord')) return "group-hover:text-[#5865F2]";
  if (name.includes('github')) return "group-hover:text-white";
  if (name.includes('twitter') || name.includes('x')) return "group-hover:text-blue-400";
  if (name.includes('youtube')) return "group-hover:text-[#FF0000]";
  if (name.includes('twitch')) return "group-hover:text-[#9146FF]";
  return "group-hover:text-primary";
};

export default function Socials() {
  const { data: socials, isLoading } = useSocials();

  // Hardcode discord if not in DB yet (for safety based on prompt requirement)
  const allSocials = socials?.length ? socials : [
    { 
      id: 999, 
      name: 'Discord Community', 
      url: 'https://discord.gg/sVbVSRPx2S', 
      icon: 'discord', 
      createdAt: null 
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <PageHeader 
        title="Connect With Us" 
        description="Join our growing community on your favorite platforms." 
      />

      <div className="max-w-2xl mx-auto mt-12">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20 rounded-xl bg-card/50" />
            ))}
          </div>
        ) : (
          <div className="grid gap-4">
            {allSocials.map((social, idx) => {
              const Icon = getIcon(social.icon);
              const hoverColor = getColor(social.icon);

              return (
                <motion.a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group flex items-center justify-between p-6 rounded-xl bg-card border border-white/10 hover:border-white/20 transition-all hover:translate-x-2"
                >
                  <div className="flex items-center gap-6">
                    <div className="p-3 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                      <Icon className={`w-8 h-8 text-gray-400 transition-colors ${hoverColor}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white font-display">{social.name}</h3>
                      <p className="text-sm text-gray-500 font-mono truncate max-w-[200px] sm:max-w-xs">{social.url}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
                </motion.a>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
