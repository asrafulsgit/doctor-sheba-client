import {
  ADMIN_NAV,
  DOCTOR_NAV,
  NavItem,
  PATIENT_NAV,
} from "@/constants/nav-links";
import { UserRole } from "@/types/user";

export function navFor(role: UserRole): NavItem[] {
  if (role === "PATIENT") return PATIENT_NAV;
  if (role === "DOCTOR") return DOCTOR_NAV;
  if (role === "ADMIN" || role === "SUPER_ADMIN") return ADMIN_NAV;
  return [];
}

export function roleLabel(role: UserRole) {
  if (role === "PATIENT") return "Patient";
  if (role === "DOCTOR") return "Doctor";
  if (role === "ADMIN" || role === "SUPER_ADMIN") return "Administrator";
}
