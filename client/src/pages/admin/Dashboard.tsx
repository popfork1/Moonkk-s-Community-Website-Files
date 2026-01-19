
import { useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  FileCode, 
  Gamepad2, 
  Youtube, 
  Bell, 
  LogOut,
  Plus
} from "lucide-react";
import type { Script, Game, ShowcaseItem } from "@shared/schema";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const isAuth = localStorage.getItem("admin_auth");
    if (!isAuth) {
      setLocation("/admin");
    }
  }, [setLocation]);

  const { data: scripts } = useQuery<Script[]>({ queryKey: ["/api/scripts"] });
  const { data: games } = useQuery<Game[]>({ queryKey: ["/api/games"] });
  const { data: showcase } = useQuery<ShowcaseItem[]>({ queryKey: ["/api/showcase"] });

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    setLocation("/admin");
  };

  const stats = [
    { label: "Total Scripts", value: scripts?.length || 0, icon: FileCode },
    { label: "Total Games", value: games?.length || 0, icon: Gamepad2 },
    { label: "Showcase Items", value: showcase?.length || 0, icon: Youtube },
    { label: "Updates", value: 0, icon: Bell },
  ];

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <LayoutDashboard className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-orbitron tracking-tighter">Admin Dashboard</h1>
        </div>
        <Button variant="outline" onClick={handleLogout} className="gap-2">
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, i) => (
          <Card key={i} className="border-primary/20 bg-background/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-primary/20 bg-background/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-orbitron text-xl">Recent Scripts</CardTitle>
            <Button size="sm" variant="outline" className="gap-1">
              <Plus className="w-4 h-4" /> Add
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scripts?.slice(0, 5).map((script) => (
                <div key={script.id} className="flex justify-between items-center p-3 rounded-lg bg-primary/5 border border-primary/10">
                  <span className="font-medium">{script.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {script.requiresKey ? "Key Required" : "Free"}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-background/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-orbitron text-xl">Showcase Items</CardTitle>
            <Button size="sm" variant="outline" className="gap-1">
              <Plus className="w-4 h-4" /> Add
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {showcase?.slice(0, 5).map((item) => (
                <div key={item.id} className="flex justify-between items-center p-3 rounded-lg bg-primary/5 border border-primary/10">
                  <span className="font-medium">{item.title}</span>
                  <span className="text-xs text-muted-foreground">{item.author}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
