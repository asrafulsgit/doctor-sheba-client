"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { StatusBadge } from "@/components/ui/badge";

import { IAppointment } from "@/types/appointment";
import { format } from "date-fns";
import Link from "next/link";
import { memo, useState } from "react";
import useQueryManager from "@/hooks/UseQueryManager";
import { AppointmentFilters } from "@/lib/query/query-keys";
import {
  useAdminAppointments,
  useUpdateAppointmentStatus,
} from "@/lib/hooks/useAppointment";
import RowSkeleton from "@/components/shared/SkeletonSet";
import { EmptyState } from "@/components/shared/PageState";
import { usePageGuard, usePagination } from "@/hooks/usePagination";
import Pager from "@/components/shared/Pagination";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";

const headers = [
  "Patient",
  "Doctor",
  "DATE/TIME",
  "STATUS",
  "ATTENDANCE",
  "PAYMENT",
  "FEE",
];

type ReviewAction = "COMPLETED" | "CANCELED";

const AppointmentTable = () => {
  const { getAllQueries } = useQueryManager();
  const pagination = usePagination();
  const allQueries: AppointmentFilters = getAllQueries();
  const { data, isLoading, isError, error } = useAdminAppointments({
    ...allQueries,
  });
  const appointments = data?.data || [];
  const meta = data?.meta;
  const isRedirecting = usePageGuard(meta, pagination);

  const { mutate: updateAppointment, isPending } = useUpdateAppointmentStatus();

  const [selectedAppointment, setSelectedAppointment] =
    useState<IAppointment | null>(null);

  const [selectedAction, setSelectedAction] = useState<ReviewAction | null>(
    null,
  );

  const handleReviewAction = (app: IAppointment, action: ReviewAction) => {
    setSelectedAppointment(app);
    setSelectedAction(action);
  };

  const handleConfirm = async () => {
    if (!selectedAppointment || !selectedAction) return;

    updateAppointment(
      { appointmentId: selectedAppointment.id, status: selectedAction },
      {
        onSuccess: () => {
          toast.success(`Appointment status update successfully.`);
          setSelectedAppointment(null);
          setSelectedAction(null);
        },
        onError: (error: any) => {
          toast.error(error?.message || "Failed to update appointment status.");
        },
      },
    );
  };

  if (isLoading || isRedirecting) {
    return (
      <div className="mt-2">
        <RowSkeleton />
      </div>
    );
  }

  if (isError || appointments?.length === 0) {
    return (
      <EmptyState
        title={
          isError ? "Unable to load appointments" : "No appointments found"
        }
        description={
          isError
            ? error.message
            : "When you have appointments, they'll show up here."
        }
        className="mt-2"
      />
    );
  }

  return (
    <>
      <div className="mt-2 overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              {headers.map((h) => (
                <TableHead
                  key={h}
                  className="uppercase text-xs text-muted-foreground"
                >
                  {h}
                </TableHead>
              ))}
              <TableHead className="uppercase text-right text-xs text-muted-foreground">
                ACTIONS
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {appointments?.map((app) => (
              <AppointmentRow
                app={app}
                key={app.id}
                onReviewAction={handleReviewAction}
              />
            ))}
          </TableBody>
        </Table>
      </div>

      <Pager
        meta={meta}
        onPageChange={pagination.setPage}
        onLimitChange={pagination.setLimit}
      />

      <AlertDialog
        open={!!selectedAppointment && !!selectedAction}
        onOpenChange={(open) => {
          if (!open && !isPending) {
            setSelectedAppointment(null);
            setSelectedAction(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {selectedAction === "COMPLETED"
                ? "Complete appointment?"
                : "Cancel appointment?"}
            </AlertDialogTitle>

            <AlertDialogDescription>
              {selectedAction === "COMPLETED"
                ? "Confirm that you have reviewed this appointment and want to mark it as completed."
                : "Are you sure you want to cancel this appointment? The applicable refund process will be initiated."}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>Back</AlertDialogCancel>

            <AlertDialogAction
              disabled={isPending}
              onClick={(e) => {
                e.preventDefault();
                handleConfirm();
              }}
            >
              {isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

const AppointmentRow = memo(function AppointmentRow({
  app,
  onReviewAction,
}: {
  app: IAppointment;
  onReviewAction: (app: IAppointment, action: ReviewAction) => void;
}) {
  const needsReview = app.requiresAdminReview && app.status === "INPROGRESS";
  return (
    <TableRow>
      <TableCell>
        <Link
          href={`/admin/patients/${app.patient.id}`}
          className="font-medium text-foreground hover:text-primary hover:underline"
        >
          {app.patient.name}
        </Link>
      </TableCell>
      <TableCell>
        <Link
          href={`/doctors/${app.doctor.id}`}
          className="font-medium text-foreground hover:text-primary hover:underline"
        >
          {app.doctor.name}
        </Link>
      </TableCell>
      <TableCell>
        <p>{format(new Date(app.schedule.startDateTime), "dd MMM yyyy")}</p>
        <p>
          <span>{format(new Date(app.schedule.startDateTime), "hh:mm a")}</span>{" "}
          - <span>{format(new Date(app.schedule.endDateTime), "hh:mm a")}</span>
        </p>
      </TableCell>

      <TableCell>
        <StatusBadge status={app.status} />
      </TableCell>
      <TableCell>
        <StatusBadge status={app.attendanceStatus} />
      </TableCell>
      <TableCell>
        <StatusBadge status={app.paymentStatus} />
      </TableCell>

      <TableCell>৳{app.doctor.appointmentFee}</TableCell>

      <TableCell className="text-right">
        {needsReview ? (
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              className="text-green-600 hover:text-green-700"
              onClick={() => onReviewAction(app, "COMPLETED")}
            >
              <CheckCircle2 className="size-4" />
              Complete
            </Button>

            <Button
              size="sm"
              variant="destructive"
              onClick={() => onReviewAction(app, "CANCELED")}
            >
              <XCircle className="size-4" />
              Cancel
            </Button>
          </div>
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </TableCell>
    </TableRow>
  );
});

export default AppointmentTable;
