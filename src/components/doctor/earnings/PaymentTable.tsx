import { StatusBadge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { IPatient } from "@/types/patient";
import { Payment, PaymentStatus } from "@/types/payment";
import { format } from "date-fns";
import { EmptyState } from "@/components/shared/PageState";
import RowSkeleton from "@/components/shared/SkeletonSet";

const headers = [
  "Date",
  "Patient",
  "Transaction ID",
  "Method",
  "Status",
  "Amount",
];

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
  if (!payments.length || isError) {
    return (
      <EmptyState
        title="Nothing here yet"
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
          </TableRow>
        </TableHeader>

        <TableBody>
          {payments.map((payment) => (
            <TableRow key={payment.id}>
              <TableCell className="text-muted-foreground">
                {format(payment.createdAt, "dd MMM yyyy")}
              </TableCell>
              <TableCell className="font-medium text-foreground">
                {payment.appointment.patient.name}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {payment.transactionId.slice(0, 12)}
              </TableCell>
              <TableCell className="font-mono text-xs text-muted-foreground">
                {payment.paymentGatewayData?.method[0]}
              </TableCell>

              <TableCell>
                <StatusBadge status={payment.status} />
              </TableCell>

              <TableCell className="font-semibold text-foreground">
                {`৳${payment.amount.toLocaleString()}`}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default PaymentTable;
