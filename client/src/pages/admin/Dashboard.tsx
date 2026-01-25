
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  LayoutDashboard, 
  FileCode, 
  Youtube, 
  Bell, 
  LogOut,
  Plus,
  Trash2,
  Pencil,
  Save,
  X,
  Cpu
} from "lucide-react";
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Script, ShowcaseItem, UpdatePost, Executor } from "@shared/schema";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [editingScript, setEditingScript] = useState<Partial<Script> | null>(null);
  const [editingUpdate, setEditingUpdate] = useState<Partial<UpdatePost> | null>(null);
  const [editingShowcase, setEditingShowcase] = useState<Partial<ShowcaseItem> | null>(null);
  const [editingExecutor, setEditingExecutor] = useState<Partial<Executor> | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ type: string, id: number, title: string } | null>(null);

  useEffect(() => {
    const isAuth = localStorage.getItem("admin_auth");
    if (!isAuth) {
      setLocation("/admin");
    }
  }, [setLocation]);

  const { data: scripts, isLoading: loadingScripts } = useQuery<Script[]>({ queryKey: ["/api/scripts"] });
  const { data: showcase } = useQuery<ShowcaseItem[]>({ queryKey: ["/api/showcase"] });
  const { data: updates } = useQuery<UpdatePost[]>({ queryKey: ["/api/updates"] });
  const { data: executors } = useQuery<Executor[]>({ queryKey: ["/api/executors"] });

  const deleteMutation = useMutation({
    mutationFn: async ({ type, id }: { type: string, id: number }) => {
      await apiRequest("DELETE", `/api/admin/${type}/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/scripts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/showcase"] });
      queryClient.invalidateQueries({ queryKey: ["/api/updates"] });
      queryClient.invalidateQueries({ queryKey: ["/api/executors"] });
      toast({ title: "Deleted successfully" });
    }
  });

  const saveScriptMutation = useMutation({
    mutationFn: async (script: Partial<Script>) => {
      if (script.id) {
        await apiRequest("PATCH", `/api/admin/scripts/${script.id}`, script);
      } else {
        await apiRequest("POST", "/api/admin/scripts", script);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/scripts"] });
      setEditingScript(null);
      toast({ title: "Script saved successfully" });
    }
  });

  const saveExecutorMutation = useMutation({
    mutationFn: async (executor: Partial<Executor>) => {
      if (executor.id) {
        await apiRequest("PATCH", `/api/admin/executors/${executor.id}`, executor);
      } else {
        await apiRequest("POST", "/api/admin/executors", executor);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/executors"] });
      setEditingExecutor(null);
      toast({ title: "Executor saved successfully" });
    }
  });

  const saveUpdateMutation = useMutation({
    mutationFn: async (update: Partial<UpdatePost>) => {
      if (update.id) {
        await apiRequest("PATCH", `/api/admin/updates/${update.id}`, update);
      } else {
        await apiRequest("POST", "/api/admin/updates", update);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/updates"] });
      setEditingUpdate(null);
      toast({ title: "Update saved successfully" });
    }
  });

  const saveShowcaseMutation = useMutation({
    mutationFn: async (item: Partial<ShowcaseItem>) => {
      if (item.id) {
        await apiRequest("PATCH", `/api/admin/showcase/${item.id}`, item);
      } else {
        await apiRequest("POST", "/api/admin/showcase", item);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/showcase"] });
      setEditingShowcase(null);
      toast({ title: "Showcase item saved successfully" });
    }
  });

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    setLocation("/admin");
  };

  const stats = [
    { label: "Total Scripts", value: scripts?.length || 0, icon: FileCode },
    { label: "Showcase Items", value: showcase?.length || 0, icon: Youtube },
    { label: "Updates", value: updates?.length || 0, icon: Bell },
    { label: "Executors", value: executors?.length || 0, icon: Cpu },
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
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

      {editingExecutor && (
        <Card className="border-primary/50 bg-background/80 backdrop-blur-md mb-8 sticky top-20 z-40">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{editingExecutor.id ? "Edit Executor" : "Add New Executor"}</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setEditingExecutor(null)}>
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input 
                  value={editingExecutor.name || ""} 
                  onChange={e => setEditingExecutor({...editingExecutor, name: e.target.value})}
                />
              </div>
              <div className="flex items-center space-x-2 pt-8">
                <Checkbox 
                  id="isPaid" 
                  checked={editingExecutor.isPaid || false} 
                  onCheckedChange={(checked) => setEditingExecutor({...editingExecutor, isPaid: !!checked})}
                />
                <Label htmlFor="isPaid">Paid Executor</Label>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Discord Link</Label>
                <Input 
                  value={editingExecutor.discordUrl || ""} 
                  onChange={e => setEditingExecutor({...editingExecutor, discordUrl: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Website URL</Label>
                <Input 
                  value={editingExecutor.websiteUrl || ""} 
                  onChange={e => setEditingExecutor({...editingExecutor, websiteUrl: e.target.value})}
                />
              </div>
            </div>
            <Button className="w-full" onClick={() => saveExecutorMutation.mutate(editingExecutor)}>
              <Save className="w-4 h-4 mr-2" /> Save Executor
            </Button>
          </CardContent>
        </Card>
      )}

      {editingShowcase && (
        <Card className="border-primary/50 bg-background/80 backdrop-blur-md mb-8 sticky top-20 z-40">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{editingShowcase.id ? "Edit Showcase" : "Add New Showcase"}</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setEditingShowcase(null)}>
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input 
                  value={editingShowcase.title || ""} 
                  onChange={e => setEditingShowcase({...editingShowcase, title: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Author</Label>
                <Input 
                  value={editingShowcase.author || ""} 
                  onChange={e => setEditingShowcase({...editingShowcase, author: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Media URL (Image or YouTube)</Label>
              <Input 
                value={editingShowcase.mediaUrl || ""} 
                onChange={e => setEditingShowcase({...editingShowcase, mediaUrl: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea 
                rows={2}
                value={editingShowcase.description || ""} 
                onChange={e => setEditingShowcase({...editingShowcase, description: e.target.value})}
              />
            </div>
            <Button className="w-full" onClick={() => saveShowcaseMutation.mutate(editingShowcase as any)}>
              <Save className="w-4 h-4 mr-2" /> Save Showcase Item
            </Button>
          </CardContent>
        </Card>
      )}

      {editingUpdate && (
        <Card className="border-primary/50 bg-background/80 backdrop-blur-md mb-8 sticky top-20 z-40">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{editingUpdate.id ? "Edit Update" : "Add New Update"}</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setEditingUpdate(null)}>
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Title (e.g. FF2 Script Update)</Label>
                <Input 
                  value={editingUpdate.title || ""} 
                  onChange={e => setEditingUpdate({...editingUpdate, title: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Version (Optional)</Label>
                <Input 
                  value={editingUpdate.version || ""} 
                  onChange={e => setEditingUpdate({...editingUpdate, version: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Content</Label>
              <Textarea 
                rows={3}
                value={editingUpdate.content || ""} 
                onChange={e => setEditingUpdate({...editingUpdate, content: e.target.value})}
              />
            </div>
            <Button className="w-full" onClick={() => saveUpdateMutation.mutate(editingUpdate)}>
              <Save className="w-4 h-4 mr-2" /> Save Update
            </Button>
          </CardContent>
        </Card>
      )}

      {editingScript && (
        <Card className="border-primary/50 bg-background/80 backdrop-blur-md mb-8 sticky top-20 z-40">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{editingScript.id ? "Edit Script" : "Add New Script"}</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setEditingScript(null)}>
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input 
                  value={editingScript.title || ""} 
                  onChange={e => setEditingScript({...editingScript, title: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Key URL (Luarmor)</Label>
                <Input 
                  value={editingScript.keyUrl || ""} 
                  onChange={e => setEditingScript({...editingScript, keyUrl: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Input 
                value={editingScript.description || ""} 
                onChange={e => setEditingScript({...editingScript, description: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>Script Content</Label>
              <Textarea 
                className="font-mono text-xs"
                rows={5}
                value={editingScript.content || ""} 
                onChange={e => setEditingScript({...editingScript, content: e.target.value})}
              />
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="featured" 
                  checked={editingScript.isFeatured || false} 
                  onCheckedChange={(checked) => setEditingScript({...editingScript, isFeatured: !!checked})}
                />
                <Label htmlFor="featured">Featured</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="requiresKey" 
                  checked={editingScript.requiresKey || false} 
                  onCheckedChange={(checked) => setEditingScript({...editingScript, requiresKey: !!checked})}
                />
                <Label htmlFor="requiresKey">Requires Key</Label>
              </div>
            </div>
            <Button className="w-full" onClick={() => saveScriptMutation.mutate(editingScript)}>
              <Save className="w-4 h-4 mr-2" /> Save Changes
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-primary/20 bg-background/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-orbitron text-xl">Manage Scripts</CardTitle>
              <Button size="sm" onClick={() => setEditingScript({ title: "", description: "", content: "", isFeatured: false, requiresKey: true })}>
                <Plus className="w-4 h-4 mr-2" /> Add Script
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {loadingScripts ? (
                  <div className="text-center py-8 text-muted-foreground animate-pulse">Loading scripts...</div>
                ) : scripts?.map((script) => (
                  <div key={script.id} className="flex justify-between items-center p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <div>
                      <div className="font-bold flex items-center gap-2">
                        {script.title}
                        {script.isFeatured && <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded uppercase">Featured</span>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => setEditingScript(script)}>
                        <Pencil className="w-4 h-4 text-primary" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => {
                        setDeleteConfirm({ type: "scripts", id: script.id, title: script.title });
                      }}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-background/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-orbitron text-xl">Manage Updates</CardTitle>
              <Button size="sm" onClick={() => setEditingUpdate({ title: "", content: "", version: "" })}>
                <Plus className="w-4 h-4 mr-2" /> Add Update
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {updates?.map((update) => (
                  <div key={update.id} className="flex justify-between items-center p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <span className="font-medium">{update.title}</span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => setEditingUpdate(update)}>
                        <Pencil className="w-4 h-4 text-primary" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => {
                        setDeleteConfirm({ type: "updates", id: update.id, title: update.title });
                      }}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-primary/20 bg-background/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-orbitron text-xl">Manage Showcase</CardTitle>
              <Button size="sm" onClick={() => setEditingShowcase({ title: "", description: "", mediaUrl: "", author: "" })}>
                <Plus className="w-4 h-4 mr-2" /> Add Showcase
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {showcase?.map((item) => (
                  <div key={item.id} className="flex justify-between items-center p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <span className="font-medium">{item.title}</span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => setEditingShowcase(item)}>
                        <Pencil className="w-4 h-4 text-primary" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => {
                        setDeleteConfirm({ type: "showcase", id: item.id, title: item.title });
                      }}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-background/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-orbitron text-xl">Manage Executors</CardTitle>
              <Button size="sm" onClick={() => setEditingExecutor({ name: "", isPaid: false, discordUrl: "", websiteUrl: "" })}>
                <Plus className="w-4 h-4 mr-2" /> Add Executor
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {executors?.map((executor) => (
                  <div key={executor.id} className="flex justify-between items-center p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{executor.name}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded uppercase ${executor.isPaid ? 'bg-amber-500/20 text-amber-500' : 'bg-emerald-500/20 text-emerald-500'}`}>
                        {executor.isPaid ? 'Paid' : 'Free'}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => setEditingExecutor(executor)}>
                        <Pencil className="w-4 h-4 text-primary" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => {
                        setDeleteConfirm({ type: "executors", id: executor.id, title: executor.name });
                      }}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <AlertDialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <AlertDialogContent className="border-primary/20 bg-background/95 backdrop-blur-xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-orbitron uppercase tracking-wider text-primary">Confirm Deletion</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <span className="text-primary font-bold">{deleteConfirm?.title}</span>? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (deleteConfirm) {
                  deleteMutation.mutate({ type: deleteConfirm.type, id: deleteConfirm.id });
                  setDeleteConfirm(null);
                }
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
