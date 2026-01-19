import { motion } from "framer-motion";
import { Calendar, GitCommit } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { useUpdates } from "@/hooks/use-data";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

export default function Updates() {
  const { data: updates, isLoading } = useUpdates();

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <PageHeader 
        title="Changelog" 
        description="Stay up to date with the latest improvements and community announcements." 
      />

      {isLoading ? (
        <div className="max-w-3xl mx-auto space-y-8">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-40 rounded-2xl bg-card/50" />
          ))}
        </div>
      ) : (
        <div className="max-w-3xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-white/10 md:left-1/2 md:-ml-px" />

          <div className="space-y-12">
            {updates && updates.length > 0 ? (
              updates.map((update, idx) => (
                <motion.div
                  key={update.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative flex flex-col md:flex-row gap-8 ${idx % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 -translate-x-1/2 md:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary shadow-[0_0_10px_rgba(147,51,234,0.5)] z-10 mt-6" />

                  {/* Date Side */}
                  <div className={`hidden md:flex w-1/2 items-center ${idx % 2 === 0 ? "justify-start" : "justify-end"}`}>
                    <div className="flex items-center gap-2 text-sm text-gray-400 font-mono">
                      <Calendar className="w-4 h-4" />
                      {update.createdAt ? format(new Date(update.createdAt), 'MMMM d, yyyy') : 'Recently'}
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="ml-16 md:ml-0 md:w-1/2">
                    <div className="bg-card border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-colors relative">
                      {/* Mobile Date */}
                      <div className="flex md:hidden items-center gap-2 text-xs text-gray-400 font-mono mb-3">
                        <Calendar className="w-3 h-3" />
                        {update.createdAt ? format(new Date(update.createdAt), 'MMM d, yyyy') : 'Recently'}
                      </div>

                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold font-display text-white">{update.title}</h3>
                        {update.version && (
                          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-primary">
                            <GitCommit className="w-3 h-3" />
                            {update.version}
                          </div>
                        )}
                      </div>
                      
                      <div className="prose prose-invert prose-sm max-w-none text-gray-400">
                        <p className="whitespace-pre-wrap">{update.content}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-20">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 mb-6">
                  <GitCommit className="w-8 h-8 text-gray-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">No recorded updates so far</h3>
                <p className="text-gray-400">Check back later for new community announcements and improvements.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
