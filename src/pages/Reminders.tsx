import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { mockReminders, Reminder } from "@/data/mockData";
import { Plus, Bell, Trash2, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const Reminders = () => {
  const [reminders, setReminders] = useState<Reminder[]>(mockReminders);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newReminder, setNewReminder] = useState({ title: "", description: "", date: "", time: "" });
  const { toast } = useToast();

  const handleAdd = () => {
    if (!newReminder.title || !newReminder.date) {
      toast({ title: "Title and date are required", variant: "destructive" });
      return;
    }
    const reminder: Reminder = {
      id: Date.now().toString(),
      ...newReminder,
      completed: false,
    };
    setReminders([reminder, ...reminders]);
    setNewReminder({ title: "", description: "", date: "", time: "" });
    setDialogOpen(false);
    toast({ title: "Reminder added!" });
  };

  const toggleComplete = (id: string) => {
    setReminders(reminders.map((r) => (r.id === id ? { ...r, completed: !r.completed } : r)));
  };

  const handleDelete = (id: string) => {
    setReminders(reminders.filter((r) => r.id !== id));
    toast({ title: "Reminder deleted" });
  };

  const upcoming = reminders.filter((r) => !r.completed);
  const completed = reminders.filter((r) => r.completed);

  return (
    <AppLayout title="Reminders">
      <div className="max-w-3xl mx-auto space-y-6">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary text-primary-foreground">
              <Plus className="h-4 w-4 mr-2" /> Add Reminder
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New Reminder</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input value={newReminder.title} onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })} placeholder="Reminder title" />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input value={newReminder.description} onChange={(e) => setNewReminder({ ...newReminder, description: e.target.value })} placeholder="Optional details" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" value={newReminder.date} onChange={(e) => setNewReminder({ ...newReminder, date: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Time</Label>
                  <Input type="time" value={newReminder.time} onChange={(e) => setNewReminder({ ...newReminder, time: e.target.value })} />
                </div>
              </div>
              <Button onClick={handleAdd} className="w-full gradient-primary text-primary-foreground">Add Reminder</Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Upcoming */}
        {upcoming.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Upcoming</h3>
            {upcoming.map((reminder, i) => (
              <motion.div key={reminder.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.05 }}>
                <Card className="shadow-card">
                  <CardContent className="p-4 flex items-center gap-3">
                    <Checkbox checked={reminder.completed} onCheckedChange={() => toggleComplete(reminder.id)} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground">{reminder.title}</p>
                      {reminder.description && <p className="text-xs text-muted-foreground mt-0.5">{reminder.description}</p>}
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {reminder.date} {reminder.time && `at ${reminder.time}`}
                      </p>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive shrink-0" onClick={() => handleDelete(reminder.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Completed */}
        {completed.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Completed</h3>
            {completed.map((reminder) => (
              <Card key={reminder.id} className="shadow-card opacity-60">
                <CardContent className="p-4 flex items-center gap-3">
                  <Checkbox checked={reminder.completed} onCheckedChange={() => toggleComplete(reminder.id)} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground line-through">{reminder.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{reminder.date}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive shrink-0" onClick={() => handleDelete(reminder.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {reminders.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <Bell className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p>No reminders yet</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Reminders;
