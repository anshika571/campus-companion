import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockAttendance, getOverallAttendance } from "@/data/mockData";
import { ClipboardCheck, TrendingUp, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

const Attendance = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const overall = getOverallAttendance();
  const [filter, setFilter] = useState("all");

  const filteredAttendance = filter === "all"
    ? mockAttendance
    : mockAttendance.filter((a) => a.subject === filter);

  return (
    <AppLayout title="Attendance">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Overall Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-full gradient-success flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-2xl">{overall}%</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">Overall Attendance</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                    {overall >= 75 ? (
                      <><TrendingUp className="h-4 w-4 text-success" /> You're in good standing</>
                    ) : (
                      <><AlertTriangle className="h-4 w-4 text-destructive" /> Below minimum requirement</>
                    )}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Filter */}
        <div className="flex items-center gap-3">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by subject" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Subjects</SelectItem>
              {mockAttendance.map((a) => (
                <SelectItem key={a.subject} value={a.subject}>{a.subject}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          {isAdmin && (
            <Button className="gradient-primary text-primary-foreground ml-auto">
              <ClipboardCheck className="h-4 w-4 mr-2" /> Mark Attendance
            </Button>
          )}
        </div>

        {/* Subject-wise */}
        <div className="space-y-3">
          {filteredAttendance.map((record, i) => (
            <motion.div
              key={record.subject}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Card className="shadow-card">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-semibold text-foreground">{record.subject}</p>
                      <p className="text-xs text-muted-foreground">
                        {record.attended}/{record.totalClasses} classes attended
                      </p>
                    </div>
                    <span
                      className={`text-lg font-bold ${
                        record.percentage >= 75 ? "text-success" : "text-destructive"
                      }`}
                    >
                      {record.percentage}%
                    </span>
                  </div>
                  <Progress
                    value={record.percentage}
                    className="h-2"
                  />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default Attendance;
