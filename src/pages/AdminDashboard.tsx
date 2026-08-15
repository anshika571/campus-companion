import { AppLayout } from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Users, Megaphone, ClipboardCheck, Calendar, BookOpen, ArrowRight, Plus } from "lucide-react";
import { mockNotices } from "@/data/mockData";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const AdminDashboard = () => {
  const { user } = useAuth();

  const stats = [
    { title: "Total Students", value: "245", icon: Users, color: "gradient-primary" },
    { title: "Notices Posted", value: `${mockNotices.length}`, icon: Megaphone, color: "gradient-accent" },
    { title: "Avg Attendance", value: "82%", icon: ClipboardCheck, color: "gradient-success" },
    { title: "Materials", value: "28", icon: BookOpen, color: "gradient-primary" },
  ];

  return (
    <AppLayout title="Admin Dashboard">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Welcome */}
        <motion.div {...fadeUp} transition={{ duration: 0.4 }}>
          <Card className="gradient-primary text-primary-foreground border-0">
            <CardContent className="py-6">
              <h2 className="text-2xl font-bold">Hello, {user?.name?.split(" ")[0]}! 👋</h2>
              <p className="text-primary-foreground/80 mt-1">Admin Panel • {user?.department}</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div key={stat.title} {...fadeUp} transition={{ duration: 0.4, delay: i * 0.1 }}>
              <Card className="shadow-card hover:shadow-card-hover transition-shadow">
                <CardContent className="p-4">
                  <div className={`h-10 w-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                    <stat.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.title}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div {...fadeUp} transition={{ duration: 0.4, delay: 0.4 }}>
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { title: "Add Notice", icon: Plus, link: "/notices", desc: "Post a new announcement" },
                  { title: "Manage Timetable", icon: Calendar, link: "/timetable", desc: "Update class schedule" },
                  { title: "View Attendance", icon: ClipboardCheck, link: "/attendance", desc: "Check & mark attendance" },
                  { title: "Upload Materials", icon: BookOpen, link: "/materials", desc: "Share study resources" },
                ].map((action) => (
                  <Link key={action.title} to={action.link}>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer">
                      <div className="h-10 w-10 rounded-lg gradient-primary flex items-center justify-center shrink-0">
                        <action.icon className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-sm text-foreground">{action.title}</p>
                        <p className="text-xs text-muted-foreground">{action.desc}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Notices */}
          <motion.div {...fadeUp} transition={{ duration: 0.4, delay: 0.5 }}>
            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <CardTitle className="text-base font-semibold">Recent Notices</CardTitle>
                <Link to="/notices" className="text-sm text-primary hover:underline flex items-center gap-1">
                  View All <ArrowRight className="h-3 w-3" />
                </Link>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockNotices.slice(0, 4).map((notice) => (
                  <div key={notice.id} className="p-3 rounded-lg bg-secondary/50">
                    <p className="font-medium text-sm text-foreground">{notice.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{notice.date}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  );
};

export default AdminDashboard;
