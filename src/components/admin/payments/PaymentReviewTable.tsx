"use client";

import Link from "next/link";
import { EmptyState } from "@/components/shared/PageState";
import { StatusBadge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatReference } from "@/helpers/formatReference";
import { getDate } from "@/helpers/getDate";
import { IPaymentReview } from "@/types/payment";
import PaymentReviewMenu from "./PaymentReviewMenu";
import RowSkeleton from "@/components/shared/SkeletonSet";

interface PaymentReviewTableProps {
  reviews: IPaymentReview[];
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
}

const headers = [
  "Transaction ID",
  "Patient",
  "Doctor",
  "Reason",
  "Date",
  "Review Status",
  "Amount",
];

const PaymentReviewTable = ({
  reviews,
  isLoading,
  isError,
  error,
}: PaymentReviewTableProps) => {
  if (isLoading) {
    return (
      <div className="mt-2">
        <RowSkeleton />
      </div>
    );
  }
  if (!reviews.length || isError) {
    return (
      <EmptyState
        title={
          isError
            ? "Unable to load payment reviews"
            : "No payment reviews found"
        }
        description={
          isError
            ? error?.message
            : "Payment reviews requiring admin decisions will appear here."
        }
        className="mt-2"
      />
    );
  }

  return (
    <>
      <div className="mt-4 overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              {headers.map((header) => (
                <TableHead
                  key={header}
                  className="px-3 text-xs uppercase text-muted-foreground"
                >
                  {header}
                </TableHead>
              ))}
              <TableHead className="px-3 text-right text-xs uppercase text-muted-foreground">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {reviews.map((review) => {
              const payment = review.payment;
              const appointment = payment.appointment;

              return (
                <TableRow key={review.id}>
                  <TableCell className="text-xs text-muted-foreground">
                    {formatReference(payment.transactionId, 12)}
                  </TableCell>

                  <TableCell>
                    <Link
                      href={`/admin/patients/${appointment.patient.id}`}
                      className="font-medium hover:text-primary hover:underline"
                    >
                      {appointment.patient.name}
                    </Link>
                  </TableCell>

                  <TableCell>
                    <Link
                      href={`/doctors/${appointment.doctor.id}`}
                      className="font-medium hover:text-primary hover:underline"
                    >
                      {appointment.doctor.name}
                    </Link>
                  </TableCell>

                  <TableCell>
                    <span className="text-sm">
                      {review?.reason?.replaceAll("_", " ")}
                    </span>
                  </TableCell>

                  <TableCell className="whitespace-nowrap text-muted-foreground">
                    {getDate(review.createdAt, "dd MMM yyyy")}
                  </TableCell>

                  <TableCell>
                    <StatusBadge status={review.status} />
                  </TableCell>

                  <TableCell className="whitespace-nowrap font-semibold">
                    ৳{payment.amount.toLocaleString()}
                  </TableCell>

                  <TableCell className="text-right">
                    <PaymentReviewMenu review={review} />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </>
  );
};

export default PaymentReviewTable;
