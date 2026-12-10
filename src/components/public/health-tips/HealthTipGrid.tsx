"use client";
import { EmptyState } from "@/components/shared/PageState";
import { Reveal } from "@/components/shared/Reveal";
import { HealthTipCardSkeleton } from "@/components/shared/SkeletonSet";
import { useHealthTips } from "@/lib/hooks/useHealthTip";
import HealthTipCard from "./HealthTipCard";
import useQueryManager from "@/hooks/UseQueryManager";
import { IHealthTipFilter } from "@/types/health-tips";
import { usePageGuard, usePagination } from "@/hooks/usePagination";
import Pager from "@/components/shared/Pagination";

const HealthTipGrid = () => {
  const { getAllQueries } = useQueryManager();
  const pagination = usePagination();
  const allQueries: IHealthTipFilter = getAllQueries();
  const { data, isLoading, isError, error } = useHealthTips(allQueries);
  const healthTips = data?.data ?? [];
  const meta = data?.meta;

  const isRedirecting = usePageGuard(meta, pagination);
  if (isLoading || isRedirecting) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <HealthTipCardSkeleton rows={3} />
      </div>
    );
  }

  if (isError || healthTips.length === 0) {
    return (
      <EmptyState
        title={isError ? error.message : "No tips match these filters"}
        description={"Try removing a filter or searching with a different tip."}
      />
    );
  }
  return (
    <>
      {" "}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {healthTips.map((article, index) => (
          <Reveal key={article.slug} delay={index * 0.07} className="h-full">
            <HealthTipCard article={article} key={article.slug} />
          </Reveal>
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

export default HealthTipGrid;
