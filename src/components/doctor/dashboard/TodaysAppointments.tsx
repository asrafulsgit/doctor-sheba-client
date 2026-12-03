import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getDate } from "@/helpers/getDate";
import { useJoinAppointment } from "@/lib/hooks/useAppointment";
import { IAppointment } from "@/types/appointment";
import { format } from "date-fns";
import { ClipboardList, Clock, Video } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

const TodaysAppointments = ({
  appointments,
}: {
  appointments: IAppointment[];
}) => {
  const { mutate: joinAppointment, isPending } = useJoinAppointment();

  const handleJoinAppointment = (appointment: IAppointment) => {
    const now = new Date();
    const startTime = new Date(appointment.schedule.startDateTime);

    const deadline = new Date(startTime.getTime() + 15 * 60 * 1000);

    const formattedStartTime = format(
      startTime,
      "dd MMM yyyy, hh:mm a",
    );

    const formattedDeadline = format(
      deadline,
      "dd MMM yyyy, hh:mm a",
    );

    if (now < startTime) {
      toast.error(
        `The appointment joining window will start at ${formattedStartTime}. Please try again at the scheduled time.`,
      );
      return;
    }

    if (now >= deadline) {
      toast.error(
        `The appointment joining window expired at ${formattedDeadline}.`,
      );
      return;
    }

    const meetingWindow = window.open("about:blank", "_blank");

    if (!meetingWindow) {
      toast.error("Please allow popups to join your consultation.");
      return;
    }

    joinAppointment(appointment.id, {
      onSuccess: ({ data }) => {
        const link = data?.meetingLink;

        if (!link) {
          meetingWindow.close();
          toast.error("Meeting link is not available yet.");
          return;
        }

        meetingWindow.location.href = link;
        toast.success("Joining your consultation...");
      },

      onError: (error: Error) => {
        meetingWindow.close();
        toast.error(
          error?.message || "Failed to join consultation.",
        );
      },
    });
  };
  return appointments?.length > 0 ? (
    <ol className="mt-4 space-y-3">
      {appointments?.map((a) => (
        <li
          key={a.id}
          className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4"
        >
          <div
            className="grid h-12 w-14 shrink-0 place-items-center 
          rounded-lg bg-primary-soft text-primary font-extrabold"
          >
            <div>{getDate(a.schedule.startDateTime, "hh")}</div>
            <div className="-mt-2">
              {getDate(a.schedule.startDateTime, "mm")}
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="truncate text-sm font-semibold text-foreground">
                {a.patient.name}
              </p>
              <StatusBadge status={a.status} />
            </div>

            <div className="mt-1.5 flex items-center gap-3 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Video className="h-3 w-3" />
                Video
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {format(new Date(a.schedule.startDateTime), "hh:mm a")} –{" "}
                {format(new Date(a.schedule.endDateTime), "hh:mm a")}
              </span>
              <span>৳{a.doctor.appointmentFee}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {a.status === "SCHEDULED" &&
              a.videoCallingId &&
              a.videoCallingLink && (
                <Button
                  size="sm"
                  variant="default"
                  disabled={isPending}
                  onClick={() => handleJoinAppointment(a)}
                >
                  <Video className="h-4 w-4" />
                  {isPending ? "Joining..." : "Join"}
                </Button>
              )}
          </div>
        </li>
      ))}
    </ol>
  ) : (
    <p className="mt-4 text-sm text-muted-foreground">
      No appointments scheduled today.
    </p>
  );
};

export default TodaysAppointments;
