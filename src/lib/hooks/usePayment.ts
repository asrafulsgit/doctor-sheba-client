import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  PaymentFilters,
  PaymentReviewFilters,
  queryKeys,
  RefundFilters,
} from "../query/query-keys";
import { api } from "../api/api-client";
import { ApiResponse } from "@/types/api-response";
import {
  AllPayment,
  IPayment,
  IPaymentReview,
  IRefund,
  MyEarnings,
  PaymentReviewStatus,
} from "@/types/payment";

export function usePatientPayments(filters: PaymentFilters) {
  return useQuery({
    queryKey: queryKeys.payments.patientPayments(filters),
    queryFn: () =>
      api<ApiResponse<IPayment>>(`/payment/my-payments`, {
        params: filters,
      }),
    staleTime: 1000 * 60 * 5,
  });
}

export function usePayments(filters: PaymentFilters) {
  return useQuery({
    queryKey: queryKeys.payments.list(filters),
    queryFn: () =>
      api<ApiResponse<AllPayment>>(`/payment/all`, {
        params: filters,
      }),
    staleTime: 1000 * 60 * 5,
  });
}

export function useMyEarnings(filters: PaymentFilters) {
  return useQuery({
    queryKey: queryKeys.payments.myEarnings(filters),
    queryFn: () =>
      api<ApiResponse<MyEarnings>>(`/payment/my-earnings`, {
        params: filters,
      }),
    staleTime: 1000 * 60 * 5,
  });
}

export function useGetRefunds(filters: RefundFilters) {
  return useQuery({
    queryKey: queryKeys.payments.refunds(filters),
    queryFn: () =>
      api<ApiResponse<IRefund[]>>("/payment/refunds", {
        params: filters,
      }),
    staleTime: 1000 * 60 * 5,
  });
}

export function useGetPaymentReviews(filters: PaymentReviewFilters) {
  return useQuery({
    queryKey: queryKeys.payments.paymentReviews(filters),
    queryFn: () =>
      api<ApiResponse<IPaymentReview[]>>("/payment/reviews", {
        params: filters,
      }),
    staleTime: 1000 * 60 * 5,
  });
}

type UpdatePaymentReview = {
  decision: PaymentReviewStatus;
  adminNote?: string;
};

export const useUpdatePaymentReview = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      ...input
    }: UpdatePaymentReview & { id: string }) => {
      return api<ApiResponse<null>>(`/payment/review/${id}`, {
        method: "PATCH",
        body: JSON.stringify(input),
      });
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.payments.all,
      });
    },
  });
};

export function useDownloadPaymentInvoice() {
  return useMutation({
    mutationFn: async (paymentId: string) => {
      const response = await api<Blob>(`/payment/${paymentId}/invoice`, {
        responseType: "blob",
      });

      return {
        blob: response,
        paymentId,
      };
    },
  });
}
