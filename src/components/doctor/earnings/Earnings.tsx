"use client";
import DashboardHeader from "@/components/shared/DashboardHeader";
import useQueryManager from "@/hooks/UseQueryManager";
import { PaymentFilters } from "@/lib/query/query-keys";
import { useMyEarnings } from "@/lib/hooks/usePayment";
import AreaChartLinear from "@/components/shared/AreaChart";
import PaymentTable from "./PaymentTable";
import EarningStats from "./EarningStats";
import PaymentsFilter from "@/components/admin/payments/PaymentsFilter";
import { usePageGuard, usePagination } from "@/hooks/usePagination";
import Pager from "@/components/shared/Pagination";

const DoctorEarnings = () => {
  const { getAllQueries } = useQueryManager();
  const pagination = usePagination();
  const allQueries: PaymentFilters = getAllQueries();
  const { data, isLoading, isError, error } = useMyEarnings(allQueries);
  const payments = data?.data?.payments;
  const stats = data?.data;
  const meta = data?.meta;
  const isRedirecting = usePageGuard(meta, pagination);

  return (
    <>
      <DashboardHeader
        title="Earnings"
        description="Track your consultation revenue and payouts."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <EarningStats
          meta={{
            last7DaysEarnings: stats?.last7DaysEarnings || 0,
            totalEarnings: stats?.totalEarnings || 0,
            lastMonthEarnings: stats?.lastMonthEarnings || 0,
            totalPaidPayments: stats?.totalPaidPayments || 0,
          }}
        />
      </div>
      <section className="my-4 bg-card shadow-soft">
        <AreaChartLinear
          chartProps={{
            header: "Monthly earnings",
            title: "Last 6 months",
            data: stats?.last6MonthsEarningsChart ?? [],
          }}
        />
      </section>

      <PaymentsFilter />

      <PaymentTable
        payments={payments ?? []}
        isLoading={isLoading || isRedirecting}
        isError={isError}
        error={error}
      />

      <Pager
        meta={meta}
        onPageChange={pagination.setPage}
        onLimitChange={pagination.setLimit}
      />
    </>
  );
};

export default DoctorEarnings;
