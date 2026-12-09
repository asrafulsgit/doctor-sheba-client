"use client";
import {
  CheckCircle2,
  Download,
  Loader,
  Receipt,
  Stethoscope,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useMyAppointment } from "../../../lib/hooks/useAppointment";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import PaymentSuccessSkeleton from "./SuccesSkeleton";
import AppointmentDetailsCard from "./AppointmentDetailsCard";
import PaymentDetailscard from "./PaymentDetailscard";
import { EmptyState } from "@/components/shared/PageState";
import useQueryManager from "@/hooks/UseQueryManager";
import { useDownloadPaymentInvoice } from "@/lib/hooks/usePayment";
import { downloader } from "@/helpers/downloader";
import { toast } from "sonner";

const PaymentSuccess = () => {
  const { getQuery } = useQueryManager();
  const router = useRouter();
  const appointmentId = getQuery("appointmentId") as string;
  const paymentId = getQuery("paymentId") as string;
  const {
    data,
    isLoading: appointmentLoading,
    isError,
    error,
  } = useMyAppointment(appointmentId);
  const { mutate: downloadInvoice, isPending } = useDownloadPaymentInvoice();

  const appointment = data?.data;
  const payment = appointment?.payments.find((p) => p.id === paymentId);

  if (!appointmentId || !paymentId) {
    router.push("/not-found");
    return null;
  }

  const handleDownloadInvoice = () => {
    downloadInvoice(paymentId, {
      onSuccess: ({ blob, paymentId }) => {
        downloader(blob, `invoice-${paymentId}.pdf`);
      },
      onError: (error) => {
        toast.error(error.message || "Failed to download invoice");
      },
    });
  };

  if (appointmentLoading) {
    return <PaymentSuccessSkeleton />;
  }

  if (isError || !appointment) {
    return (
      <EmptyState
        title={isError ? "Unable to load appointment" : "Appointment not found"}
        description={isError ? error.message : ""}
      />
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-6 sm:py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success-soft text-success-one">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h1 className="mt-3 sm:mt-5 text-3xl font-semibold tracking-tight text-foreground">
          Payment successful
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Your appointment is confirmed. A receipt has been sent to your email.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            <Stethoscope className="h-4 w-4 text-primary" /> Appointment
          </div>
          {appointment ? (
            <AppointmentDetailsCard appointment={appointment} />
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              Appointment details unavailable.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            <Receipt className="h-4 w-4 text-primary" /> Payment
          </div>
          {payment ? (
            <PaymentDetailscard payment={payment} />
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              Payment details unavailable.
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        <Button
          onClick={handleDownloadInvoice}
          disabled={!payment || isPending}
          variant="outline"
        >
          {isPending ? (
            <Loader className="size-4 animate-spin" />
          ) : (
            <Download className="size-4" />
          )}
          Download receipt
        </Button>
        <Button asChild>
          <Link href="/patient/appointments">View appointment</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href="/doctors">Book another</Link>
        </Button>
      </div>
    </section>
  );
};
export function Row({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium text-foreground">{value}</dd>
    </div>
  );
}
export default PaymentSuccess;
