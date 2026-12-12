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
import AppointmentActionMenu from "./AppointmentActionMenu";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import Pager from "@/components/shared/Pagination";
import useQueryManager from "@/hooks/UseQueryManager";
import { AppointmentFilters } from "@/lib/query/query-keys";
import { useMyAppointments } from "@/lib/hooks/useAppointment";
import RowSkeleton from "@/components/shared/SkeletonSet";
import { EmptyState } from "@/components/shared/PageState";
import { usePageGuard, usePagination } from "@/hooks/usePagination";

const headers = [" ", "PATIENT", "DATE/TIME", "STATUS", "ATTENDANCE"];

const AppointmentTable = () => {
  const { getAllQueries } = useQueryManager();
  const pagination = usePagination();

  const allQueries: AppointmentFilters = getAllQueries();
  const { data, isLoading, isError, error } = useMyAppointments({
    ...allQueries,
  });
  const appointments = data?.data ?? [];
  const meta = data?.meta;

  const isRedirecting = usePageGuard(meta, pagination);

  if (isLoading || isRedirecting)
    return (
      <div className="mt-2">
        <RowSkeleton />{" "}
      </div>
    );

  if (isError || !appointments.length) {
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
                  className="uppercase text-xs text-muted-foreground px-4"
                >
                  {h}
                </TableHead>
              ))}
              <TableHead className="uppercase text-xs text-right text-muted-foreground px-4">
                ACTION
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {appointments.map((app) => (
              <TableRow key={app.id}>
                <TableCell className="flex gap-2">
                  <div className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-primary-soft text-primary">
                    {app.patient.profilePhoto ? (
                      <Image
                        src={app.patient.profilePhoto ?? ""}
                        alt={`${app.patient.name} profile photo`}
                        className="h-full w-full rounded-full object-cover"
                        width={40}
                        height={40}
                      />
                    ) : (
                      <span>{app.patient.name.charAt(0).toUpperCase()}</span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/doctor/patients/${app.patient.id}`}
                      className="font-medium text-foreground hover:text-primary hover:underline"
                    >
                      {app.patient.name}
                    </Link>
                    <StatusBadge status={app.paymentStatus} />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {app.patient.email}
                  </p>
                </TableCell>
                <TableCell>
                  <p>
                    {format(
                      new Date(app.schedule.startDateTime),
                      "dd MMM yyyy",
                    )}
                  </p>
                  <p>
                    <span>
                      {format(new Date(app.schedule.startDateTime), "hh:mm a")}
                    </span>{" "}
                    -{" "}
                    <span>
                      {format(new Date(app.schedule.endDateTime), "hh:mm a")}
                    </span>
                  </p>
                </TableCell>

                <TableCell>
                  <StatusBadge status={app.status} />
                </TableCell>

                <TableCell>
                  <StatusBadge status={app.attendanceStatus} />
                </TableCell>

                <TableCell className="text-center">
                  <AppointmentActionMenu appointment={app} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <Pager
        meta={meta}
        onPageChange={pagination.setPage}
        onLimitChange={pagination.setLimit}
      />
    </>
  );
};

export default AppointmentTable;
