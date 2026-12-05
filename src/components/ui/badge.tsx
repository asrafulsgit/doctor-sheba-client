import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";
import {
  PaymentReviewStatus,
  PaymentStatus,
  RefundStatus,
} from "@/types/payment";
import { AppointmentStatus, AttendanceStatus } from "@/types/appointment";

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        destructive:
          "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
        outline:
          "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
        ghost:
          "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span";

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

type Status =
  | AppointmentStatus
  | PaymentStatus
  | RefundStatus
  | AttendanceStatus
  | PaymentReviewStatus
  | "ACTIVE"
  | "BLOCKED"
  | "DELETED";

const styles: Record<Status, string> = {
  // Appointment
  SCHEDULED: "bg-info-soft text-info-one",
  INPROGRESS: "bg-warning-soft text-warning-foreground",
  COMPLETED: "bg-success-soft text-success-one",
  CANCELED: "bg-destructive-soft text-destructive",
  MISSED: "bg-destructive-soft text-destructive",
  // Attendance
  NOT_STARTED: "bg-info-soft text-info-one",
  BOTH_PRESENT: "bg-success-soft text-success-one",
  DOCTOR_ABSENT: "bg-destructive-soft text-destructive",
  PATIENT_ABSENT: "bg-destructive-soft text-destructive",
  BOTH_ABSENT: "bg-destructive-soft text-destructive",
  // Payment
  PAID: "bg-success-soft text-success-one",
  UNPAID: "bg-warning-soft text-warning-foreground",
  FAILED: "bg-destructive-soft text-destructive",

  // Refund
  REFUND_PENDING: "bg-warning-soft text-warning-foreground",
  REFUNDED: "bg-success-soft text-success-one",
  REFUND_FAILED: "bg-destructive-soft text-destructive",
  REFUND_APPROVED: "bg-success-soft text-success",
  REFUND_REJECTED: "bg-destructive/10 text-destructive",

  // Other
  PENDING: "bg-warning-soft text-warning-foreground",
  PROCESSING: "bg-info-soft text-info-one",
  SUCCEEDED: "bg-success-soft text-success-one",
  ACTIVE: "bg-success-soft text-success-one",
  BLOCKED: "bg-destructive-soft text-destructive",
  DELETED: "bg-destructive-soft text-destructive",
};

const labels: Record<Status, string> = {
  // Appointment
  SCHEDULED: "Scheduled",
  INPROGRESS: "In progress",
  COMPLETED: "Completed",
  CANCELED: "Cancelled",
  MISSED: "Missed",

  // Attendance
  NOT_STARTED: "Not started",
  BOTH_PRESENT: "Both present",
  DOCTOR_ABSENT: "Doctor absent",
  PATIENT_ABSENT: "Patient absent",
  BOTH_ABSENT: "Both absent",

  // Payment
  PAID: "Paid",
  UNPAID: "Unpaid",
  FAILED: "Failed",
  REFUND_APPROVED: "Refund Approved",
  REFUND_REJECTED: "Refund Rejected",

  // Refund
  REFUND_PENDING: "Refund pending",
  REFUNDED: "Refunded",
  REFUND_FAILED: "Refund failed",

  // Other
  PENDING: "Pending",
  PROCESSING: "Processing",
  SUCCEEDED: "Succeeded",
  ACTIVE: "Active",
  BLOCKED: "Blocked",
  DELETED: "Deleted",
};

function StatusBadge({
  status,
  className,
}: {
  status: Status;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
        styles[status],
        className,
      )}
    >
      {labels[status]}
    </span>
  );
}

export { Badge, badgeVariants, StatusBadge };
