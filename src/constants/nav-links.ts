import {
  Menu,
  X,
  LogOut,
  Stethoscope,
  ChevronRight,
  LayoutDashboard,
  Calendar,
  Users,
  FileText,
  FlaskConical,
  Wallet2,
  HeartPulse,
  Star,
  Settings,
  ClipboardList,
  ListChecks,
  UserCog,
  BarChart3,
  Tags,
} from "lucide-react";

export const publicNavBarLinks = [
  { label: "Find doctors", to: "/doctors" as const },
  { label: "Specialties", to: "/specialties" as const },
  { label: "Health tips", to: "/health-tips" as const },
  { label: "About", to: "/about" as const },
  { label: "Contact", to: "/contact" as const },
];

export interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const PATIENT_NAV: NavItem[] = [
  { to: "/patient/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/patient/appointments", label: "Appointments", icon: Calendar },
  { to: "/patient/doctors", label: "My Doctors", icon: Users },
  { to: "/patient/prescriptions", label: "Prescriptions", icon: FileText },
  { to: "/patient/reports", label: "Medical Reports", icon: FlaskConical },
  { to: "/patient/payments", label: "Payments", icon: Wallet2 },
  { to: "/patient/health-profile", label: "Health Profile", icon: HeartPulse },
  { to: "/patient/settings", label: "Settings", icon: Settings },
];

export const DOCTOR_NAV: NavItem[] = [
  { to: "/doctor/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/doctor/appointments", label: "Appointments", icon: Calendar },
  { to: "/doctor/patients", label: "Patient Records", icon: Users },
  { to: "/doctor/schedules", label: "Schedules", icon: ListChecks },
  { to: "/doctor/prescriptions", label: "Prescriptions", icon: ClipboardList },
  { to: "/doctor/health-tips", label: "Health Tips", icon: FileText },
  { to: "/doctor/reviews", label: "Reviews", icon: Star },
  { to: "/doctor/earnings", label: "Earnings", icon: Wallet2 },
  { to: "/doctor/settings", label: "Settings", icon: Settings },
];

export const ADMIN_NAV: NavItem[] = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/doctors", label: "Doctors", icon: Stethoscope },
  { to: "/admin/patients", label: "Patients", icon: Users },
  { to: "/admin/appointments", label: "Appointments", icon: Calendar },
  { to: "/admin/schedules", label: "Schedules", icon: ListChecks },
  { to: "/admin/payments", label: "Payments", icon: Wallet2 },
  { to: "/admin/specialties", label: "Specialties", icon: Tags },
  { to: "/admin/admins", label: "Admins", icon: UserCog },
];