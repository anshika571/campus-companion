import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { mockMaterials, StudyMaterial } from "@/data/mockData";
import { Plus, BookOpen, Download, FileText, FileIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const StudyMaterials = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const [materials, setMaterials] = useState<StudyMaterial[]>(mockMaterials);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newMaterial, setNewMaterial] = useState({ fileName: "", subject: "" });
  const { toast } = useToast();

  const handleUpload = () => {
    if (!newMaterial.fileName || !newMaterial.subject) {
      toast({ title: "All fields required", variant: "destructive" });
      return;
    }
    const material: StudyMaterial = {
      id: Date.now().toString(),
      ...newMaterial,
      uploadDate: new Date().toISOString().split("T")[0],
      uploadedBy: user?.name || "Admin",
      fileSize: "1.2 MB",
      fileType: "PDF",
    };
    setMaterials([material, ...materials]);
    setNewMaterial({ fileName: "", subject: "" });
    setDialogOpen(false);
    toast({ title: "Material uploaded!" });
  };

  const fileIcon = (type: string) => {
    switch (type) {
      case "PDF": return <FileText className="h-5 w-5" />;
      default: return <FileIcon className="h-5 w-5" />;
    }
  };

  return (
    <AppLayout title="Study Materials">
      <div className="max-w-3xl mx-auto space-y-6">
        {isAdmin && (
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gradient-primary text-primary-foreground">
                <Plus className="h-4 w-4 mr-2" /> Upload Material
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Upload Study Material</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>File Name</Label>
                  <Input value={newMaterial.fileName} onChange={(e) => setNewMaterial({ ...newMaterial, fileName: e.target.value })} placeholder="e.g. DS_Unit4_Graphs.pdf" />
                </div>
                <div className="space-y-2">
                  <Label>Subject</Label>
                  <Input value={newMaterial.subject} onChange={(e) => setNewMaterial({ ...newMaterial, subject: e.target.value })} placeholder="e.g. Data Structures" />
                </div>
                <div className="space-y-2">
                  <Label>File</Label>
                  <Input type="file" className="cursor-pointer" />
                  <p className="text-xs text-muted-foreground">File upload is a placeholder — connect backend for actual uploads</p>
                </div>
                <Button onClick={handleUpload} className="w-full gradient-primary text-primary-foreground">Upload</Button>
              </div>
            </DialogContent>
          </Dialog>
        )}

        {materials.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p>No study materials uploaded yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {materials.map((material, i) => (
              <motion.div key={material.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.05 }}>
                <Card className="shadow-card hover:shadow-card-hover transition-shadow">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      {fileIcon(material.fileType)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{material.fileName}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{material.subject} • {material.fileSize}</p>
                      <p className="text-xs text-muted-foreground">{material.uploadDate} • {material.uploadedBy}</p>
                    </div>
                    <Button variant="outline" size="sm" className="shrink-0">
                      <Download className="h-4 w-4 mr-1" /> Download
                    </Button>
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

export default StudyMaterials;
