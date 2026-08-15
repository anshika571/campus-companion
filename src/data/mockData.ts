// Mock data for UniTrack App

export interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  department: string;
  year: string;
  rollNo: string;
  avatar?: string;
}

export interface TimetableEntry {
  id: string;
  day: string;
  subject: string;
  time: string;
  classroom: string;
  teacher: string;
}

export interface AttendanceRecord {
  subject: string;
  totalClasses: number;
  attended: number;
  percentage: number;
}

export interface Notice {
  id: string;
  title: string;
  description: string;
  date: string;
  author: string;
  priority: "normal" | "important" | "urgent";
}

export interface Reminder {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  completed: boolean;
}

export interface StudyMaterial {
  id: string;
  fileName: string;
  subject: string;
  uploadDate: string;
  uploadedBy: string;
  fileSize: string;
  fileType: string;
}

// Mock Users
export const mockStudentUser: User = {
  id: "1",
  name: "Rahul Sharma",
  email: "rahul@college.edu",
  role: "student",
  department: "Computer Science",
  year: "3rd Year",
  rollNo: "CS2023045",
};

export const mockAdminUser: User = {
  id: "2",
  name: "Dr. Priya Mehta",
  email: "priya.mehta@college.edu",
  role: "admin",
  department: "Computer Science",
  year: "",
  rollNo: "",
};

// Mock Timetable
export const mockTimetable: TimetableEntry[] = [
  { id: "1", day: "Monday", subject: "Data Structures", time: "09:00 - 10:00", classroom: "Room 301", teacher: "Dr. Kumar" },
  { id: "2", day: "Monday", subject: "Database Systems", time: "10:00 - 11:00", classroom: "Room 205", teacher: "Prof. Singh" },
  { id: "3", day: "Monday", subject: "Operating Systems", time: "11:30 - 12:30", classroom: "Lab 102", teacher: "Dr. Gupta" },
  { id: "4", day: "Tuesday", subject: "Computer Networks", time: "09:00 - 10:00", classroom: "Room 301", teacher: "Dr. Patel" },
  { id: "5", day: "Tuesday", subject: "Data Structures", time: "10:00 - 11:00", classroom: "Lab 101", teacher: "Dr. Kumar" },
  { id: "6", day: "Tuesday", subject: "Mathematics III", time: "11:30 - 12:30", classroom: "Room 401", teacher: "Prof. Joshi" },
  { id: "7", day: "Wednesday", subject: "Database Systems", time: "09:00 - 10:00", classroom: "Room 205", teacher: "Prof. Singh" },
  { id: "8", day: "Wednesday", subject: "Operating Systems", time: "10:00 - 11:00", classroom: "Lab 102", teacher: "Dr. Gupta" },
  { id: "9", day: "Wednesday", subject: "Soft Skills", time: "02:00 - 03:00", classroom: "Room 101", teacher: "Ms. Rao" },
  { id: "10", day: "Thursday", subject: "Computer Networks", time: "09:00 - 10:00", classroom: "Room 301", teacher: "Dr. Patel" },
  { id: "11", day: "Thursday", subject: "Mathematics III", time: "10:00 - 11:00", classroom: "Room 401", teacher: "Prof. Joshi" },
  { id: "12", day: "Thursday", subject: "Data Structures", time: "02:00 - 03:00", classroom: "Lab 101", teacher: "Dr. Kumar" },
  { id: "13", day: "Friday", subject: "Database Systems", time: "09:00 - 10:00", classroom: "Room 205", teacher: "Prof. Singh" },
  { id: "14", day: "Friday", subject: "Operating Systems", time: "11:30 - 12:30", classroom: "Lab 102", teacher: "Dr. Gupta" },
  { id: "15", day: "Saturday", subject: "Computer Networks", time: "09:00 - 10:00", classroom: "Room 301", teacher: "Dr. Patel" },
  { id: "16", day: "Saturday", subject: "Project Work", time: "10:00 - 12:00", classroom: "Lab 201", teacher: "Dr. Kumar" },
];

// Mock Attendance
export const mockAttendance: AttendanceRecord[] = [
  { subject: "Data Structures", totalClasses: 40, attended: 36, percentage: 90 },
  { subject: "Database Systems", totalClasses: 38, attended: 30, percentage: 79 },
  { subject: "Operating Systems", totalClasses: 35, attended: 28, percentage: 80 },
  { subject: "Computer Networks", totalClasses: 36, attended: 32, percentage: 89 },
  { subject: "Mathematics III", totalClasses: 34, attended: 22, percentage: 65 },
  { subject: "Soft Skills", totalClasses: 15, attended: 14, percentage: 93 },
];

// Mock Notices
export const mockNotices: Notice[] = [
  { id: "1", title: "Mid-Semester Examination Schedule", description: "Mid-semester exams will commence from March 15th. Detailed timetable will be shared soon. Students are advised to prepare accordingly.", date: "2026-02-28", author: "Examination Cell", priority: "important" },
  { id: "2", title: "Annual Tech Fest - TechVista 2026", description: "Register for TechVista 2026 happening on March 20-22. Events include hackathon, coding contest, robotics, and more.", date: "2026-02-25", author: "Student Council", priority: "normal" },
  { id: "3", title: "Library Hours Extended", description: "Library will remain open until 10 PM during the exam period starting March 10th.", date: "2026-02-22", author: "Library Department", priority: "normal" },
  { id: "4", title: "Attendance Warning", description: "Students with attendance below 75% will not be eligible for exams. Please check your attendance status.", date: "2026-02-20", author: "Dean's Office", priority: "urgent" },
  { id: "5", title: "Guest Lecture on AI & ML", description: "A guest lecture on AI and Machine Learning by Dr. Andrew Ng will be held on March 5th in the Main Auditorium.", date: "2026-02-18", author: "CSE Department", priority: "normal" },
];

// Mock Reminders
export const mockReminders: Reminder[] = [
  { id: "1", title: "Submit DS Assignment", description: "Data Structures assignment on Trees and Graphs", date: "2026-03-05", time: "11:59 PM", completed: false },
  { id: "2", title: "Lab Report Submission", description: "Database lab report for experiment 5", date: "2026-03-03", time: "05:00 PM", completed: false },
  { id: "3", title: "Register for TechVista", description: "Complete hackathon registration", date: "2026-03-10", time: "06:00 PM", completed: false },
  { id: "4", title: "Library Book Return", description: "Return 'Introduction to Algorithms' book", date: "2026-03-02", time: "04:00 PM", completed: true },
];

// Mock Study Materials
export const mockMaterials: StudyMaterial[] = [
  { id: "1", fileName: "DS_Unit3_Trees.pdf", subject: "Data Structures", uploadDate: "2026-02-25", uploadedBy: "Dr. Kumar", fileSize: "2.4 MB", fileType: "PDF" },
  { id: "2", fileName: "DBMS_Normalization_Notes.pdf", subject: "Database Systems", uploadDate: "2026-02-22", uploadedBy: "Prof. Singh", fileSize: "1.8 MB", fileType: "PDF" },
  { id: "3", fileName: "OS_Process_Scheduling.pptx", subject: "Operating Systems", uploadDate: "2026-02-20", uploadedBy: "Dr. Gupta", fileSize: "5.1 MB", fileType: "PPTX" },
  { id: "4", fileName: "CN_TCP_IP_Model.pdf", subject: "Computer Networks", uploadDate: "2026-02-18", uploadedBy: "Dr. Patel", fileSize: "3.2 MB", fileType: "PDF" },
  { id: "5", fileName: "Math3_Laplace_Transform.pdf", subject: "Mathematics III", uploadDate: "2026-02-15", uploadedBy: "Prof. Joshi", fileSize: "1.5 MB", fileType: "PDF" },
];

// Helper to get today's timetable
export const getTodayTimetable = (): TimetableEntry[] => {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const today = days[new Date().getDay()];
  return mockTimetable.filter((entry) => entry.day === today);
};

// Helper to get overall attendance percentage
export const getOverallAttendance = (): number => {
  const total = mockAttendance.reduce((sum, r) => sum + r.totalClasses, 0);
  const attended = mockAttendance.reduce((sum, r) => sum + r.attended, 0);
  return Math.round((attended / total) * 100);
};
