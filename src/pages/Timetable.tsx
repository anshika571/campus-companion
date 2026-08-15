import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { mockTimetable, TimetableEntry } from "@/data/mockData";
import { Plus, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const Timetable = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const [timetable, setTimetable] = useState<TimetableEntry[]>(mockTimetable);
  const [selectedDay, setSelectedDay] = useState<string>(days[0]);
  const { toast } = useToast();

  // Add entry form state
  const [newEntry, setNewEntry] = useState({ subject: "", time: "", classroom: "", teacher: "" });
  const [dialogOpen, setDialogOpen] = useState(false);

  const dayEntries = timetable.filter((e) => e.day === selectedDay);

  const handleAdd = () => {
    if (!newEntry.subject || !newEntry.time) {
      toast({ title: "Subject and time are required", variant: "destructive" });
      return;
    }
    const entry: TimetableEntry = {
      id: Date.now().toString(),
      day: selectedDay,
      ...newEntry,
    };
    setTimetable([...timetable, entry]);
    setNewEntry({ subject: "", time: "", classroom: "", teacher: "" });
    setDialogOpen(false);
    toast({ title: "Class added successfully!" });
  };

  return (
    <AppLayout title="Timetable">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Day Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {days.map((day) => (
            <Button
              key={day}
              variant={selectedDay === day ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedDay(day)}
              className={selectedDay === day ? "gradient-primary text-primary-foreground shrink-0" : "shrink-0"}
            >
              {day.slice(0, 3)}
            </Button>
          ))}
        </div>

        {/* Add button for admin */}
        {isAdmin && (
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gradient-primary text-primary-foreground">
                <Plus className="h-4 w-4 mr-2" /> Add Class
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Class for {selectedDay}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Subject</Label>
                  <Input value={newEntry.subject} onChange={(e) => setNewEntry({ ...newEntry, subject: e.target.value })} placeholder="e.g. Data Structures" />
                </div>
                <div className="space-y-2">
                  <Label>Time</Label>
                  <Input value={newEntry.time} onChange={(e) => setNewEntry({ ...newEntry, time: e.target.value })} placeholder="e.g. 09:00 - 10:00" />
                </div>
                <div className="space-y-2">
                  <Label>Classroom</Label>
                  <Input value={newEntry.classroom} onChange={(e) => setNewEntry({ ...newEntry, classroom: e.target.value })} placeholder="e.g. Room 301" />
                </div>
                <div className="space-y-2">
                  <Label>Teacher</Label>
                  <Input value={newEntry.teacher} onChange={(e) => setNewEntry({ ...newEntry, teacher: e.target.value })} placeholder="e.g. Dr. Kumar" />
                </div>
                <Button onClick={handleAdd} className="w-full gradient-primary text-primary-foreground">Add Class</Button>
              </div>
            </DialogContent>
          </Dialog>
        )}

        {/* Timetable Grid */}
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" /> {selectedDay}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {dayEntries.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">No classes scheduled for {selectedDay}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {dayEntries.map((entry) => (
                  <div key={entry.id} className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors">
                    <div className="h-12 w-20 rounded-lg gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
                      {entry.time.split(" - ")[0]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-foreground">{entry.subject}</p>
                      <p className="text-sm text-muted-foreground">{entry.time}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-medium text-foreground">{entry.classroom}</p>
                      <p className="text-xs text-muted-foreground">{entry.teacher}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Timetable;
