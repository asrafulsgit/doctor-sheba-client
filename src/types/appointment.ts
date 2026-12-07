import { IDoctor } from "./doctors";
import { IPatient } from "./patient";
import { IPayment, Payment, PaymentStatus } from "./payment";
import { ISchedule } from "./schedule";

export type AppointmentStatus =
  | "SCHEDULED"
  | "INPROGRESS"
  | "COMPLETED"
  | "CANCELED"
  | "MISSED";

export type AttendanceStatus =
  | "NOT_STARTED"
  | "BOTH_PRESENT"
  | "DOCTOR_ABSENT"
  | "PATIENT_ABSENT"
  | "BOTH_ABSENT";

export interface IAppointment {
  id: string;
  patientId: string;
  patient: IPatient;
  doctorId: string;
  doctor: IDoctor;
  scheduleId: string;
  videoCallingId?: string;
  videoCallingLink?: string;
  videoCallingStatus?: string;
  status: AppointmentStatus;
  attendanceStatus: AttendanceStatus;
  paymentStatus: PaymentStatus;
  schedule: ISchedule;
  payments: Payment[];
  requiresAdminReview: boolean;
  createdAt: string;
  updatedAt: string;
}
