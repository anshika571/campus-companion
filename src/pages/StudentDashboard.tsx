import { AppLayout } from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  ClipboardCheck,
  Calendar,
  Megaphone,
  Bell,
  BookOpen,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import {
  getTodayTimetable,
  getOverallAttendance,
  mockNotices,
  mockReminders,
} from "@/data/mockData";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const StudentDashboard = () => {
  const { user } = useAuth();
  const todayClasses = getTodayTimetable();
  const attendance = getOverallAttendance();
  const latestNotices = mockNotices.slice(0, 3);
  const upcomingReminders = mockReminders.filter((r) => !r.completed).slice(0, 3);

  return (
    <AppLayout title="Dashboard">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Welcome Banner */}
        <motion.div {...fadeUp} transition={{ duration: 0.4 }}>
          <Card className="gradient-primary text-primary-foreground border-0 overflow-hidden relative">
            <CardContent className="py-6">
              <h2 className="text-2xl font-bold">Welcome back, {user?.name?.split(" ")[0]}! 👋</h2>
              <p className="text-primary-foreground/80 mt-1">{user?.department} • {user?.year} • Roll No: {user?.rollNo}</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: "Attendance", value: `${attendance}%`, icon: ClipboardCheck, color: "gradient-success", link: "/attendance" },
            { title: "Today's Classes", value: `${todayClasses.length}`, icon: Calendar, color: "gradient-primary", link: "/timetable" },
            { title: "Notices", value: `${mockNotices.length}`, icon: Megaphone, color: "gradient-accent", link: "/notices" },
            { title: "Reminders", value: `${upcomingReminders.length}`, icon: Bell, color: "gradient-primary", link: "/reminders" },
          ].map((item, i) => (
            <motion.div key={item.title} {...fadeUp} transition={{ duration: 0.4, delay: i * 0.1 }}>
              <Link to={item.link}>
                <Card className="shadow-card hover:shadow-card-hover transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className={`h-10 w-10 rounded-xl ${item.color} flex items-center justify-center mb-3`}>
                      <item.icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <p className="text-2xl font-bold text-foreground">{item.value}</p>
                    <p className="text-xs text-muted-foreground">{item.title}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Today's Timetable */}
          <motion.div {...fadeUp} transition={{ duration: 0.4, delay: 0.3 }}>
            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <CardTitle className="text-base font-semibold">Today's Schedule</CardTitle>
                <Link to="/timetable" className="text-sm text-primary hover:underline flex items-center gap-1">
                  View All <ArrowRight className="h-3 w-3" />
                </Link>
              </CardHeader>
              <CardContent className="space-y-3">
                {todayClasses.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="h-10 w-10 mx-auto mb-2 opacity-40" />
                    <p className="text-sm">No classes today 🎉</p>
                  </div>
                ) : (
                  todayClasses.map((cls) => (
                    <div key={cls.id} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                      <div className="h-10 w-10 rounded-lg gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
                        {cls.time.split(" ")[0]}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-sm text-foreground truncate">{cls.subject}</p>
                        <p className="text-xs text-muted-foreground">{cls.classroom} • {cls.teacher}</p>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Attendance Overview */}
          <motion.div {...fadeUp} transition={{ duration: 0.4, delay: 0.4 }}>
            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <CardTitle className="text-base font-semibold">Attendance Overview</CardTitle>
                <Link to="/attendance" className="text-sm text-primary hover:underline flex items-center gap-1">
                  Details <ArrowRight className="h-3 w-3" />
                </Link>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-16 w-16 rounded-full gradient-success flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-lg">{attendance}%</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Overall Attendance</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-success" /> Good standing
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Latest Notices */}
          <motion.div {...fadeUp} transition={{ duration: 0.4, delay: 0.5 }}>
            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <CardTitle className="text-base font-semibold">Latest Notices</CardTitle>
                <Link to="/notices" className="text-sm text-primary hover:underline flex items-center gap-1">
                  View All <ArrowRight className="h-3 w-3" />
                </Link>
              </CardHeader>
              <CardContent className="space-y-3">
                {latestNotices.map((notice) => (
                  <div key={notice.id} className="p-3 rounded-lg bg-secondary/50">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-sm text-foreground">{notice.title}</p>
                      {notice.priority === "urgent" && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-destructive/10 text-destructive font-medium shrink-0">
                          Urgent
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{notice.date} • {notice.author}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div {...fadeUp} transition={{ duration: 0.4, delay: 0.6 }}>
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3">
                {[
                  { title: "Timetable", icon: Calendar, link: "/timetable" },
                  { title: "Attendance", icon: ClipboardCheck, link: "/attendance" },
                  { title: "Materials", icon: BookOpen, link: "/materials" },
                  { title: "Reminders", icon: Bell, link: "/reminders" },
                ].map((action) => (
                  <Link key={action.title} to={action.link}>
                    <Button variant="outline" className="w-full h-auto py-4 flex flex-col gap-2 hover:bg-primary/5 hover:border-primary/30">
                      <action.icon className="h-5 w-5 text-primary" />
                      <span className="text-xs font-medium">{action.title}</span>
                    </Button>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  );
};

export default StudentDashboard;
