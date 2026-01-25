
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/PageHeader";
import { Cpu, Globe, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Executor } from "@shared/schema";

export default function Executors() {
  const { data: executors, isLoading } = useQuery<Executor[]>({
    queryKey: ["/api/executors"],
  });

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <PageHeader 
          title="Supported Executors" 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {isLoading ? (
            Array(6).fill(0).map((_, i) => (
              <Card key={i} className="border-primary/20 bg-background/50 backdrop-blur-sm animate-pulse">
                <CardHeader className="h-24" />
                <CardContent className="h-32" />
              </Card>
            ))
          ) : executors?.map((executor) => (
            <Card key={executor.id} className="border-primary/20 bg-background/50 backdrop-blur-sm hover:border-primary/50 transition-all group overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Cpu className="w-6 h-6" />
                    </div>
                    <CardTitle className="font-orbitron text-xl tracking-tighter">{executor.name}</CardTitle>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-widest ${executor.isPaid ? 'bg-amber-500/20 text-amber-500 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30'}`}>
                    {executor.isPaid ? 'Paid' : 'Free'}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="pt-4 space-y-6">
                <div className="flex gap-3">
                  {executor.websiteUrl && (
                    <Button asChild variant="outline" className="flex-1 gap-2 border-primary/20 hover:bg-primary/10 hover:border-primary/40">
                      <a href={executor.websiteUrl} target="_blank" rel="noopener noreferrer">
                        <Globe className="w-4 h-4" />
                        Website
                      </a>
                    </Button>
                  )}
                  {executor.discordUrl && (
                    <Button asChild variant="outline" className="flex-1 gap-2 border-primary/20 hover:bg-primary/10 hover:border-primary/40">
                      <a href={executor.discordUrl} target="_blank" rel="noopener noreferrer">
                        <MessageSquare className="w-4 h-4" />
                        Discord
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {!isLoading && executors?.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground">No executors added yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
