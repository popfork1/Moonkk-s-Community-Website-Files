import { motion } from "framer-motion";
import { Copy, Download, FileCode2, Check, Key, KeyRound, Filter, Search, Activity, CircleOff } from "lucide-react";
import { useState, useMemo } from "react";
import { PageHeader } from "@/components/PageHeader";
import { useScripts } from "@/hooks/use-data";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import JSZip from "jszip";

export default function Scripts() {
  const { data: scripts, isLoading } = useScripts();
  const { toast } = useToast();
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'key' | 'keyless'>('all');
  const [searchQuery, setSearchQuery] = useState("");

  const filteredScripts = useMemo(() => {
    if (!scripts) return [];
    
    let filtered = [...scripts];
    
    if (filter === 'key') {
      filtered = filtered.filter(s => s.requiresKey);
    } else if (filter === 'keyless') {
      filtered = filtered.filter(s => !s.requiresKey);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(s => 
        s.title.toLowerCase().includes(query) || 
        s.description.toLowerCase().includes(query)
      );
    }

    return filtered.sort((a, b) => {
      if (a.isFeatured && !b.isFeatured) return -1;
      if (!a.isFeatured && b.isFeatured) return 1;
      return 0;
    });
  }, [scripts, filter, searchQuery]);

  const handleCopy = (content: string, id: number) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    toast({
      title: "Script Copied!",
      description: "The script code has been copied to your clipboard.",
    });
    setTimeout(() => setCopiedId(null), 2000);
  };

  const downloadScript = (title: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const downloadAllScripts = async () => {
    const scriptsToDownload = filteredScripts.filter(s => s.content);
    
    if (!scriptsToDownload.length) {
      toast({
        title: "No scripts to download",
        description: "None of the selected scripts have code content.",
        variant: "destructive"
      });
      return;
    }

    const zip = new JSZip();
    scriptsToDownload.forEach(script => {
      zip.file(`${script.title}.txt`, script.content!);
    });

    try {
      const content = await zip.generateAsync({ type: "blob" });
      const url = window.URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = "moonkk_scripts_bundle.zip";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      toast({
        title: "Download failed",
        description: "Failed to create the script bundle.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <PageHeader 
        title="Premium Scripts" 
        description="Browse our collection of high-quality scripts tailored for your needs." 
      />

      <div className="flex flex-col lg:flex-row justify-between gap-6 mb-12">
        <div className="flex flex-col md:flex-row gap-4 flex-1">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search scripts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-primary/50 transition-all"
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-400">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filter:</span>
            </div>
            <div className="flex p-1 rounded-xl bg-white/5 border border-white/10">
              {(['all', 'key', 'keyless'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "px-6 py-2 rounded-lg text-sm font-medium transition-all capitalize",
                    filter === f 
                      ? "bg-primary text-white shadow-lg shadow-primary/20" 
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  {f === 'keyless' ? 'Keyless' : f === 'key' ? 'Requires Key' : 'All Scripts'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={downloadAllScripts}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold transition-all shadow-lg shadow-primary/20 shrink-0"
        >
          <Download className="w-5 h-5" />
          Download All
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-64 rounded-2xl bg-card/50" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredScripts.map((script, idx) => (
            <motion.div
              key={script.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group relative bg-card/80 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-primary/50 transition-all hover:shadow-[0_0_30px_-10px_rgba(147,51,234,0.3)] flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex flex-wrap gap-2">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <FileCode2 className="w-6 h-6 text-primary" />
                  </div>
                  {script.requiresKey ? (
                    <div className="flex items-center gap-1 px-3 py-1 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs font-bold">
                      <Key className="w-3 h-3" />
                      KEY
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 px-3 py-1 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-bold">
                      <KeyRound className="w-3 h-3" />
                      KEYLESS
                    </div>
                  )}
                  {script.status === 'up' ? (
                    <div className="flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold">
                      <Activity className="w-3 h-3" />
                      ONLINE
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 px-3 py-1 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-bold">
                      <CircleOff className="w-3 h-3" />
                      OFFLINE
                    </div>
                  )}
                </div>
                {script.isFeatured && (
                  <span className="px-3 py-1 text-xs font-bold text-black bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full shrink-0">
                    FEATURED
                  </span>
                )}
              </div>

              <h3 className="text-xl font-bold text-white mb-2 font-display">{script.title}</h3>
              <p className="text-gray-400 text-sm mb-4 flex-grow">{script.description}</p>

              {script.requiresKey && (
                <div className="mb-6 p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {script.keyUrl ? (
                      <span className="flex items-start gap-2">
                        <KeyRound className="w-3 h-3 mt-0.5 text-secondary shrink-0" />
                        Take the key from the website and enter it in the script code at the top where it says "PUT UR KEY IN HERE"
                      </span>
                    ) : (
                      <span className="flex items-start gap-2">
                        <Activity className="w-3 h-3 mt-0.5 text-yellow-500 shrink-0" />
                        You will receive a link to get the key directly in the console when you run the script.
                      </span>
                    )}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-3 mt-auto">
                {script.content && (
                  <>
                    <button
                      onClick={() => handleCopy(script.content!, script.id)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium transition-colors border border-white/10"
                    >
                      {copiedId === script.id ? (
                        <>
                          <Check className="w-4 h-4 text-green-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Code</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => downloadScript(script.title, script.content!)}
                      className="flex items-center justify-center p-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10"
                      title="Download .txt"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </>
                )}

                {script.keyUrl && (
                  <a
                    href={script.keyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-secondary/10 hover:bg-secondary/20 text-secondary font-medium transition-colors border border-secondary/20"
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>Get Key</span>
                  </a>
                )}
                
                {script.downloadUrl && (
                  <a
                    href={script.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium transition-colors shadow-lg shadow-primary/20"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
