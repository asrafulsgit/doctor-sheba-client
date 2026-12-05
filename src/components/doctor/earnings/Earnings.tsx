"use client";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardHeader from "@/components/shared/DashboardHeader";
import useQueryManager from "@/hooks/UseQueryManager";
import { PaymentFilters } from "@/lib/query/query-keys";
import { useMyEarnings } from "@/lib/hooks/usePayment";
import AreaChartLinear from "@/components/shared/AreaChart";
import PaymentTable from "./PaymentTable";
import EarningStats from "./EarningStats";
import PaymentsFilter from "@/components/admin/payments/PaymentsFilter";

const DoctorEarnings = () => {
  const { getAllQueries } = useQueryManager();
  const allQueries: PaymentFilters = getAllQueries();
  const { data, isLoading, isError, error } = useMyEarnings(allQueries);
  const payments = data?.data?.payments;
  const meta = data?.data;
  return (
    <>
      <DashboardHeader
        title="Earnings"
        description="Track your consultation revenue and payouts."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <EarningStats
          meta={{
            last7DaysEarnings: meta?.last7DaysEarnings || 0,
            totalEarnings: meta?.totalEarnings || 0,
            lastMonthEarnings: meta?.lastMonthEarnings || 0,
            totalPaidPayments: meta?.totalPaidPayments || 0,
          }}
        />
      </div>
      <section className="my-4 bg-card shadow-soft">
        <AreaChartLinear
          chartProps={{
            header: "Monthly earnings",
            title: "Last 6 months",
            data: meta?.last6MonthsEarningsChart ?? [],
          }}
        />
      </section>

      <PaymentsFilter />

      <PaymentTable
        payments={payments ?? []}
        isLoading={isLoading}
        isError={isError}
        error={error}
      />
    </>
  );
};

export default DoctorEarnings;
