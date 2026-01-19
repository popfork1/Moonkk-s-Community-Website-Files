import { motion } from "framer-motion";
import { Play, User, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { useShowcase } from "@/hooks/use-data";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export default function Showcase() {
  const { data: items, isLoading } = useShowcase();

  const isVideo = (url: string) => url.match(/\.(mp4|webm|ogg)$/i) || url.includes("youtube") || url.includes("vimeo") || url.includes("youtu.be");

  const getYoutubeEmbedUrl = (url: string) => {
    if (url.includes("youtube.com/watch?v=")) {
      return url.replace("watch?v=", "embed/");
    }
    if (url.includes("youtu.be/")) {
      return url.replace("youtu.be/", "youtube.com/embed/");
    }
    return url;
  };

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <PageHeader 
        title="Community Showcase" 
        description="Highlights and creations from our amazing community members." 
      />

      {isLoading ? (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-64 w-full rounded-2xl bg-card/50 break-inside-avoid" />
          ))}
        </div>
      ) : (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {items?.map((item, idx) => (
            <Dialog key={item.id}>
              <DialogTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-card"
                >
                  <div className="relative">
                    {isVideo(item.mediaUrl) ? (
                      <div className="aspect-video bg-black/50 flex items-center justify-center relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                        <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                           <Play className="w-12 h-12 text-white/80" />
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center z-20 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all">
                          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                            <Play className="w-5 h-5 text-white fill-white" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <img 
                        src={item.mediaUrl} 
                        alt={item.title}
                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent z-20 translate-y-2 group-hover:translate-y-0 transition-transform">
                      <h3 className="font-display font-bold text-white text-lg">{item.title}</h3>
                      {item.author && (
                        <div className="flex items-center gap-2 mt-1 text-xs text-gray-300">
                          <User className="w-3 h-3" />
                          <span>{item.author}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl bg-black/95 border-white/10 p-0 overflow-hidden">
                <div className="w-full h-full flex flex-col">
                  <div className="relative w-full bg-black flex items-center justify-center aspect-video">
                    {isVideo(item.mediaUrl) ? (
                      item.mediaUrl.includes("youtube") || item.mediaUrl.includes("youtu.be") ? (
                        <iframe
                          src={getYoutubeEmbedUrl(item.mediaUrl)}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      ) : (
                        <video src={item.mediaUrl} controls className="w-full h-full max-h-[70vh]" />
                      )
                    ) : (
                      <img src={item.mediaUrl} alt={item.title} className="w-full h-full object-contain max-h-[70vh]" />
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h2 className="text-2xl font-display font-bold text-white mb-2">{item.title}</h2>
                        <p className="text-gray-400">{item.description}</p>
                      </div>
                      {item.scriptUrl && (
                        <a
                          href={item.scriptUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Get Script
                        </a>
                      )}
                    </div>
                    {item.author && (
                      <div className="mt-4 flex items-center gap-2 text-sm text-primary">
                        <User className="w-4 h-4" />
                        Created by {item.author}
                      </div>
                    )}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      )}
    </div>
  );
}
