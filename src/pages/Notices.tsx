import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { mockNotices, Notice } from "@/data/mockData";
import { Plus, Megaphone, Trash2, Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const Notices = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const [notices, setNotices] = useState<Notice[]>(mockNotices);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newNotice, setNewNotice] = useState({ title: "", description: "", priority: "normal" as Notice["priority"] });
  const { toast } = useToast();

  const handleAdd = () => {
    if (!newNotice.title || !newNotice.description) {
      toast({ title: "Fill all fields", variant: "destructive" });
      return;
    }
    const notice: Notice = {
      id: Date.now().toString(),
      ...newNotice,
      date: new Date().toISOString().split("T")[0],
      author: user?.name || "Admin",
    };
    setNotices([notice, ...notices]);
    setNewNotice({ title: "", description: "", priority: "normal" });
    setDialogOpen(false);
    toast({ title: "Notice posted!" });
  };

  const handleDelete = (id: string) => {
    setNotices(notices.filter((n) => n.id !== id));
    toast({ title: "Notice deleted" });
  };

  const priorityColors = {
    normal: "bg-primary/10 text-primary",
    important: "bg-accent/10 text-accent-foreground",
    urgent: "bg-destructive/10 text-destructive",
  };

  return (
    <AppLayout title="Notice Board">
      <div className="max-w-3xl mx-auto space-y-6">
        {isAdmin && (
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gradient-primary text-primary-foreground">
                <Plus className="h-4 w-4 mr-2" /> Add Notice
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Post New Notice</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input value={newNotice.title} onChange={(e) => setNewNotice({ ...newNotice, title: e.target.value })} placeholder="Notice title" />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea value={newNotice.description} onChange={(e) => setNewNotice({ ...newNotice, description: e.target.value })} placeholder="Notice details..." rows={4} />
                </div>
                <div className="space-y-2">
                  <Label>Priority</Label>
                  <div className="flex gap-2">
                    {(["normal", "important", "urgent"] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setNewNotice({ ...newNotice, priority: p })}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium border-2 transition-all capitalize ${
                          newNotice.priority === p
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-border text-muted-foreground"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                <Button onClick={handleAdd} className="w-full gradient-primary text-primary-foreground">Post Notice</Button>
              </div>
            </DialogContent>
          </Dialog>
        )}

        {notices.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <Megaphone className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p>No notices posted yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {notices.map((notice, i) => (
              <motion.div
                key={notice.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <Card className="shadow-card hover:shadow-card-hover transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-foreground">{notice.title}</h3>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium capitalize ${priorityColors[notice.priority]}`}>
                            {notice.priority}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">{notice.description}</p>
                        <p className="text-xs text-muted-foreground mt-3">{notice.date} • {notice.author}</p>
                      </div>
                      {isAdmin && (
                        <div className="flex gap-1 shrink-0">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => handleDelete(notice.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Notices;
