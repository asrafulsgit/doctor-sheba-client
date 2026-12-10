"use client";

import { EmptyState } from "@/components/shared/PageState";
import { DoctorCardSkeleton } from "@/components/shared/SkeletonSet";
import useQueryManager from "@/hooks/UseQueryManager";
import { useDoctors } from "@/lib/hooks/UseDoctor";
import { IDoctorFilter } from "@/types/doctors";
import { DoctorCard } from "./DoctorCard";
import { usePageGuard, usePagination } from "@/hooks/usePagination";
import Pager from "@/components/shared/Pagination";

const DoctorsGrid = () => {
  const { getAllQueries } = useQueryManager();
  const pagination = usePagination();
  const allQueries: IDoctorFilter = getAllQueries();
  const { data, isLoading, isError, error } = useDoctors(allQueries);
  const doctors = data?.data;
  const meta = data?.meta;

  const isRedirecting = usePageGuard(meta, pagination);
  if (isLoading || isRedirecting) {
    return (
      <div className="grid min-h-117.5 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <DoctorCardSkeleton rows={3} />
      </div>
    );
  }

  if (isError || !doctors?.length) {
    return (
      <EmptyState
        title={isError ? error.message : "No doctors found"}
        description="try again later"
      />
    );
  }

  return (
    <>
      <div className="grid gap-1 sm:gap-4 grid-cols-2  md:grid-cols-3">
        {doctors?.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
      <Pager
        meta={meta}
        onPageChange={pagination.setPage}
        onLimitChange={pagination.setLimit}
      />
    </>
  );
};

export default DoctorsGrid;
