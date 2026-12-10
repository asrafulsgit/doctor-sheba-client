"use client";
import { Button } from "@/components/ui/button";
import { downloader } from "@/helpers/downloader";
import { getDate } from "@/helpers/getDate";
import { useDownloadPrescription } from "@/lib/hooks/usePrescription";
import { IPrescription } from "@/types/prescription";
import { Calendar, Download, Loader2, Pill } from "lucide-react";
import { toast } from "sonner";

const PrescriptionCard = ({
  prescription,
}: {
  prescription: IPrescription;
}) => {
  const { mutate: downloadPrescription, isPending } = useDownloadPrescription();

  const handleDownload = (id: string) => {
    if (!id) return;
    downloadPrescription(id, {
      onSuccess: ({ blob, id }) => {
        downloader(blob, `prescription-${id}.pdf`);
      },
      onError: (error) => {
        toast.error(error.message || "Failed to download prescription");
      },
    });
  };
  return (
    <article
      key={prescription.id}
      className="rounded-2xl border border-border bg-card p-6 shadow-soft transition hover:shadow-elevated"
    >
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-primary inline-flex items-center gap-1">
            <Pill className="h-3.5 w-3.5" />
            Rx
          </p>
          <h3 className="mt-1 text-base font-semibold text-foreground">
            {prescription.diagnosis}
          </h3>
          <p className="text-xs text-muted-foreground">
            {prescription?.doctor?.name} ·{" "}
            <Calendar className="inline h-3 w-3" />{" "}
            {getDate(prescription.createdAt, "dd MMM yyyy")}
          </p>
        </div>
        <Button
          size="icon"
          variant="outline"
          disabled={isPending}
          onClick={() => handleDownload(prescription.id)}
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
        </Button>
      </header>
      <div className="mt-4 divide-y divide-border rounded-lg border border-border">
        {prescription.medications.map((m) => (
          <div
            key={m.name}
            className="flex items-start justify-between gap-3 p-3"
          >
            <div>
              <p className="text-sm font-medium text-foreground">{m.name}</p>
              <p className="text-xs text-muted-foreground">
                {m.dosage} · {m.frequency}
              </p>
            </div>
            <span className="rounded-full bg-primary-soft px-2 py-0.5 text-xs font-medium text-primary">
              {m.duration}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">Instructions:</span>{" "}
        {prescription.instructions}
      </p>
      {prescription.followUpDate && (
        <p className="mt-2 text-xs text-warning-foreground inline-flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          Follow-up: {getDate(prescription.followUpDate, "dd MMM yyyy")}
        </p>
      )}
    </article>
  );
};

export default PrescriptionCard;
