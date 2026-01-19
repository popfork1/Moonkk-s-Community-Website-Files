import { motion } from "framer-motion";
import { Play, User, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { useShowcase } from "@/hooks/use-data";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useLocation } from "wouter";

export default function Showcase() {
  const { data: items, isLoading } = useShowcase();
  const [, setLocation] = useLocation();

  const isVideo = (url: string) => url.match(/\.(mp4|webm|ogg)$/i) || url.includes("youtube") || url.includes("vimeo") || url.includes("youtu.be");

  const getYoutubeEmbedUrl = (url: string) => {
    let videoId = "";
    if (url.includes("youtube.com/watch?v=")) {
      videoId = url.split("v=")[1].split("&")[0];
    } else if (url.includes("youtu.be/")) {
      videoId = url.split("/").pop() || "";
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  };

  const getYoutubeThumbnail = (url: string) => {
    let videoId = "";
    if (url.includes("watch?v=")) {
      videoId = url.split("v=")[1].split("&")[0];
    } else if (url.includes("youtu.be/")) {
      videoId = url.split("/").pop() || "";
    }
    return videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : null;
  };

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <PageHeader 
        title="Community Showcase" 
        description="Highlights and creations from our amazing community members." 
      />

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-64 w-full rounded-2xl bg-card/50" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items?.map((item, idx) => (
            <Dialog key={item.id}>
              <DialogTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-card aspect-video"
                >
                  <div className="absolute inset-0">
                    {isVideo(item.mediaUrl) ? (
                      <div className="w-full h-full bg-slate-900 flex items-center justify-center relative">
                        {getYoutubeThumbnail(item.mediaUrl) ? (
                          <img 
                            src={getYoutubeThumbnail(item.mediaUrl)!}
                            className="w-full h-full object-cover opacity-60"
                            alt={item.title}
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                        )}
                        <div className="absolute inset-0 flex items-center justify-center z-20">
                          <div className="w-12 h-12 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                            <Play className="w-5 h-5 text-white fill-white" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <img 
                        src={item.mediaUrl} 
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent z-20">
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
                <DialogTitle className="sr-only">{item.title}</DialogTitle>
                <DialogDescription className="sr-only">{item.description}</DialogDescription>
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
                    <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                      <div>
                        <h2 className="text-2xl font-display font-bold text-white mb-2">{item.title}</h2>
                        <p className="text-gray-400">{item.description}</p>
                      </div>
                      <button
                        onClick={() => setLocation("/scripts")}
                        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold transition-all shadow-lg shadow-primary/20 shrink-0"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Go to Scripts
                      </button>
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
