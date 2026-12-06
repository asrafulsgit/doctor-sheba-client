"use client";
import DashboardHeader from "@/components/shared/DashboardHeader";
import Stats from "./Stats";
import useQueryManager from "@/hooks/UseQueryManager";
import {
  PaymentFilters,
  PaymentReviewFilters,
  RefundFilters,
} from "@/lib/query/query-keys";
import {
  useGetPaymentReviews,
  useGetRefunds,
  usePayments,
} from "@/lib/hooks/usePayment";
import PaymentTable from "./PaymentTable";
import PaymentsFilter from "./PaymentsFilter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/shared/PageState";
import RowSkeleton from "@/components/shared/SkeletonSet";
import RefundTable from "@/components/patient/payments/RefundTable";
import PaymentReviewTable from "./PaymentReviewTable";
import PaymentReviewFilter from "./PaymentReviewFilter";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { usePageGuard, usePagination } from "@/hooks/usePagination";
import Pager from "@/components/shared/Pagination";
import RefundFilter from "./RefundFilter";

type TabValue = "payments" | "refunds" | "reviews";
const AdminPayments = () => {
  const searchParams = useSearchParams();
  const { clearQuery } = useQueryManager();
  const [activeTab, setActiveTab] = useState<TabValue>("payments");
  const [pendingTab, setPendingTab] = useState<TabValue | null>(null);

  const queryString = searchParams.toString();

  useEffect(() => {
    if (pendingTab && !queryString) {
      setActiveTab(pendingTab);
      setPendingTab(null);
    }
  }, [pendingTab, queryString]);

  const handleTabChange = (value: string) => {
    const next = value as TabValue;
    if (next === activeTab) return;

    if (!queryString) {
      setActiveTab(next);
      return;
    }

    setPendingTab(next);
    clearQuery();
  };

  return (
    <>
      <DashboardHeader
        title="Payments"
        description="All transactions across the platform."
      />
      <Tabs value={activeTab} onValueChange={handleTabChange}>
        <TabsList>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="refunds">Refunds</TabsTrigger>
          <TabsTrigger value="reviews">Payment Reviews</TabsTrigger>
        </TabsList>

        <TabsContent value="payments">
          <PaymentsContent />
        </TabsContent>

        <TabsContent value="refunds">
          <RefundFilter />
          <AdminRefundContent />
        </TabsContent>

        <TabsContent value="reviews">
          <AdminPaymentReviewContent />
        </TabsContent>
      </Tabs>
    </>
  );
};

function PaymentsContent() {
  const { getAllQueries } = useQueryManager();
  const pagination = usePagination();
  const allQueries: PaymentFilters = getAllQueries();
  const { data, isLoading, isError, error } = usePayments(allQueries);
  const payments = data?.data?.payments;
  const statsData = data?.data?.stats;
  const meta = data?.meta;
  const isRedirecting = usePageGuard(meta, pagination);
  const stats = {
    paidAmount: statsData?.paidAmount ?? 0,
    unPaidAmount: statsData?.unPaidAmount ?? 0,
    currentMonthPaidAmount: statsData?.currentMonthPaidAmount ?? 0,
  };

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <Stats stats={stats} />
      </div>

      <PaymentsFilter />

      <PaymentTable
        payments={payments ?? []}
        isLoading={isLoading || isRedirecting}
        error={error}
        isError={isError}
      />

      <Pager
        meta={meta}
        onPageChange={pagination.setPage}
        onLimitChange={pagination.setLimit}
      />
    </>
  );
}

function AdminRefundContent() {
  const { getAllQueries } = useQueryManager();
  const pagination = usePagination();
  const allQueries: RefundFilters = getAllQueries();
  const { data, isLoading, isError, error } = useGetRefunds(allQueries);
  const refunds = data?.data;
  const meta = data?.meta;
  const isRedirecting = usePageGuard(meta, pagination);

  if (isLoading || isRedirecting) {
    return (
      <div className="mt-2">
        <RowSkeleton />
      </div>
    );
  }

  if (isError || !refunds?.length) {
    return (
      <EmptyState
        title={isError ? "Unable to load refunds" : "No refunds found"}
        description={
          isError
            ? error.message
            : "When you have refunds, they'll show up here."
        }
        className="mt-2"
      />
    );
  }

  return (
    <>
      <RefundTable refunds={refunds} />
      <Pager
        meta={meta}
        onPageChange={pagination.setPage}
        onLimitChange={pagination.setLimit}
      />
    </>
  );
}

function AdminPaymentReviewContent() {
  const { getAllQueries } = useQueryManager();
  const allQueries: PaymentReviewFilters = getAllQueries();
  const { data, isLoading, isError, error } = useGetPaymentReviews(allQueries);

  const reviews = data?.data;

  return (
    <>
      <PaymentReviewFilter />
      <PaymentReviewTable
        reviews={reviews ?? []}
        isLoading={isLoading}
        isError={isError}
        error={error}
      />
    </>
  );
}

export default AdminPayments;
