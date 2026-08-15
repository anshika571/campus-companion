import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  LayoutDashboard,
  Calendar,
  ClipboardCheck,
  Megaphone,
  Bell,
  UserCircle,
} from "lucide-react";

const studentItems = [
  { title: "Home", url: "/dashboard", icon: LayoutDashboard },
  { title: "Timetable", url: "/timetable", icon: Calendar },
  { title: "Attendance", url: "/attendance", icon: ClipboardCheck },
  { title: "Notices", url: "/notices", icon: Megaphone },
  { title: "Profile", url: "/profile", icon: UserCircle },
];

const adminItems = [
  { title: "Home", url: "/dashboard", icon: LayoutDashboard },
  { title: "Timetable", url: "/timetable", icon: Calendar },
  { title: "Attendance", url: "/attendance", icon: ClipboardCheck },
  { title: "Notices", url: "/notices", icon: Megaphone },
  { title: "Profile", url: "/profile", icon: UserCircle },
];

export function BottomNav() {
  const { user } = useAuth();
  const location = useLocation();
  const items = user?.role === "admin" ? adminItems : studentItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border md:hidden">
      <div className="flex items-center justify-around py-2">
        {items.map((item) => {
          const isActive = location.pathname === item.url;
          return (
            <Link
              key={item.title}
              to={item.url}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <item.icon className={`h-5 w-5 ${isActive ? "stroke-[2.5]" : ""}`} />
              <span className="text-[10px] font-medium">{item.title}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
