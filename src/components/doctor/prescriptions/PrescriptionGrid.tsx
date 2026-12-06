"use client";

import useQueryManager from "@/hooks/UseQueryManager";
import { useMyPrescriptions } from "@/lib/hooks/usePrescription";
import { PrescriptionFilters } from "@/lib/query/query-keys";
import PrescriptionCard from "./PrescriptionCard";
import PrescriptionCardSkeleton from "@/components/patient/prescriptions/PrescriptionCardSkeleton";
import { EmptyState } from "@/components/shared/PageState";
import { usePageGuard, usePagination } from "@/hooks/usePagination";
import Pager from "@/components/shared/Pagination";

const PrescriptionGrid = () => {
  const { getAllQueries } = useQueryManager();
  const pagination = usePagination();

  const filters: PrescriptionFilters = getAllQueries();
  const { data, isLoading, isError, error } = useMyPrescriptions(filters);
  const prescriptions = data?.data || [];
  const meta = data?.meta;
  const isRedirecting = usePageGuard(meta, pagination);
  if (isLoading || isRedirecting)
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        <PrescriptionCardSkeleton />
      </div>
    );

  if (isError || !prescriptions.length) {
    return (
      <EmptyState
        title={
          isError ? "Unable to load prescriptions" : "No prescription found"
        }
        description={
          isError
            ? error.message
            : "When you have prescriptions, they'll show up here."
        }
      />
    );
  }
  return (
    <>
      <div className="grid gap-4 lg:grid-cols-2">
        {prescriptions.map((prescription) => (
          <PrescriptionCard key={prescription.id} prescription={prescription} />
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

export default PrescriptionGrid;
