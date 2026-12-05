import { EmptyState } from "@/components/shared/PageState";
import RowSkeleton from "@/components/shared/SkeletonSet";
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
import { Payment } from "@/types/payment";
import Link from "next/link";
import { memo } from "react";

const headers = ["Txn ID", "Patient", "Doctor", "Date", "Method", "Status"];
const PaymentTable = ({
  payments,
  isLoading,
  isError,
  error,
}: {
  payments: Payment[];
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
}) => {
  if (isLoading) {
    return (
      <div className="mt-2">
        <RowSkeleton />
      </div>
    );
  }
  if (isError || payments?.length === 0) {
    return (
      <EmptyState
        title={isError ? "Unable to load payments" : "No payments found"}
        description={
          isError
            ? error?.message
            : "When you have payments, they'll show up here."
        }
        className="mt-2"
      />
    );
  }
  return (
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
            <TableHead className="uppercase text-xs text-right text-muted-foreground px-2">
              Amount
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {payments?.map((payment) => (
            <TableRow key={payment.id}>
              <TableCell className="text-xs text-muted-foreground">
                {formatReference(payment.transactionId, 12)}
              </TableCell>
              <TableCell>
                <Link
                  href={`/admin/patients/${payment.appointment.patient.id}`}
                  className="font-medium text-foreground hover:text-primary hover:underline"
                >
                  {payment.appointment.patient.name}
                </Link>
              </TableCell>
              <TableCell>
                <Link
                  href={`/doctors/${payment.appointment.doctor.id}`}
                  className="font-medium text-foreground hover:text-primary hover:underline"
                >
                  {payment.appointment.doctor.name}
                </Link>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {getDate(payment.createdAt, "dd MMM yyyy")}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {payment.paymentGatewayData?.method[0]}
              </TableCell>
              <TableCell className="">
                <StatusBadge status={payment.status} />
              </TableCell>
              <TableCell className="text-right font-semibold">
                ৳{payment.amount.toLocaleString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default memo(PaymentTable);
