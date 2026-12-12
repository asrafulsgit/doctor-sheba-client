"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { usePatientRecords } from "@/lib/hooks/UseDoctor";
import { getDate } from "@/helpers/getDate";
import useQueryManager from "@/hooks/UseQueryManager";
import { PatientFilters } from "@/lib/query/query-keys";
import RowSkeleton from "@/components/shared/SkeletonSet";
import { EmptyState } from "@/components/shared/PageState";
import Pager from "@/components/shared/Pagination";
import { usePageGuard, usePagination } from "@/hooks/usePagination";
import { bloodGroupLabels } from "@/constants/patient";

const headers = [
  "PATIENT",
  "DOB / GENDER",
  "BLOOD",
  "CONTACT",
  "MY LAST VISIT",
  "MY VISITS",
  "ACTION",
];

const PatientRecordTable = () => {
  const { getAllQueries } = useQueryManager();
  const pagination = usePagination();

  const allQueries: PatientFilters = getAllQueries();
  const { data, isLoading, isError, error } = usePatientRecords(allQueries);
  const patients = data?.data ?? [];
  const meta = data?.meta;
  const isRedirecting = usePageGuard(meta, pagination);

  if (isLoading || isRedirecting)
    return (
      <div className="mt-2">
        <RowSkeleton />
      </div>
    );

  if (isError || !patients.length) {
    return (
      <EmptyState
        title={isError ? "Unable to load patients" : "Patients not found"}
        description={
          isError
            ? error.message
            : "When you have patients, they'll show up here."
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
                  className="uppercase text-xs text-muted-foreground px-2"
                >
                  {h}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {patients.map((patient) => (
              <TableRow key={patient.id}>
                <TableCell className="flex gap-2">
                  <Link
                    href={`/doctor/patients/${patient.id}`}
                    className="flex items-center gap-3 text-left"
                  >
                    <div className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-primary-soft text-primary">
                      {patient.profilePhoto ? (
                        <Image
                          src={patient.profilePhoto ?? ""}
                          alt={`${patient.name} profile photo`}
                          className="h-full w-full rounded-full object-cover"
                          width={40}
                          height={40}
                        />
                      ) : (
                        <span>{patient.name.charAt(0).toUpperCase()}</span>
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-foreground hover:text-primary hover:underline">
                        {patient.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {patient.email}
                      </p>
                    </div>
                  </Link>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {patient?.patientHealthData?.dateOfBirth || "N/A"} ·{" "}
                  {patient?.patientHealthData?.gender === "MALE"
                    ? "Male"
                    : "Female"}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {patient?.patientHealthData?.bloodGroup && (
                    <span className="rounded-md bg-destructive-soft px-2 py-0.5 text-xs font-medium text-destructive">
                      {bloodGroupLabels[patient.patientHealthData.bloodGroup]}
                    </span>
                  )}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {patient.contactNumber ?? "N/A"}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {patient?.lastVisit
                    ? getDate(patient.lastVisit, "dd MMM yyyy")
                    : "N/A"}
                </TableCell>
                <TableCell className="font-medium">
                  {patient.totalVisits}
                </TableCell>

                <TableCell className="text-center">
                  <Link href={`/doctor/patients/${patient.id}`}>
                    <Button size="sm" variant="ghost">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </Link>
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

export default PatientRecordTable;
