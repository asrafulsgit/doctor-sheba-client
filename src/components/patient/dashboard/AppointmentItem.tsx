"use client"
import { Calendar, Clock, Stethoscope, Video } from "lucide-react";
import { format } from "date-fns";
import { StatusBadge } from "@/components/ui/badge";
import type { UpcomingAppointment } from "@/types/patient";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useJoinAppointment } from "@/lib/hooks/useAppointment";
import { toast } from "sonner";

interface AppointmentItemProps {
  appointment: UpcomingAppointment;
}

const AppointmentItem = ({ appointment }: AppointmentItemProps) => {
  const { mutate: joinAppointment, isPending } = useJoinAppointment();

  const handleJoinAppointment = async () => {
    const now = new Date();
    const startTime = new Date(appointment.schedule.startDateTime);

    const deadline = new Date(startTime.getTime() + 15 * 60 * 1000);

    const formattedStartTime = format(startTime, "dd MMM yyyy, hh:mm a");

    const formattedDeadline = format(deadline, "dd MMM yyyy, hh:mm a");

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
      onError: (error: any) => {
        meetingWindow.close();
        toast.error(error?.message || "Failed to join consultation.");
      },
    });
  };
  return (
    <>
      <div
        className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start 
      sm:justify-between"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl">
            {appointment.doctor.profilePhoto ? (
              <Image
                src={appointment.doctor.profilePhoto ?? ""}
                alt={`${appointment.doctor?.name ?? "Doctor"} profile photo`}
                className="h-full w-full rounded-xl object-cover border border-primary-soft"
                width={48}
                height={48}
              />
            ) : (
              <Stethoscope
                className="size-7 bg-primary-soft 
          text-primary"
              />
            )}
          </div>

          <div className="min-w-0">
            <p className="truncate font-semibold text-foreground">
              {appointment.doctor.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {appointment.doctor.designation}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
          <StatusBadge status={appointment.status} />
        </div>
      </div>

      <div
        className="flex justify-between  gap-3 border-t border-border px-4 py-2 
      flex-col sm:flex-row"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-1">
            <Calendar className="size-4 text-primary" />
            <p className="truncate text-xs font-medium text-foreground">
              {format(
                new Date(appointment.schedule.startDateTime),
                "dd MMM yyyy",
              )}
            </p>
          </div>

          <div className="flex items-center gap-1">
            <Clock className="size-4 text-primary" />
            <p className="text-xs font-medium text-foreground">
              {format(new Date(appointment.schedule.startDateTime), "hh:mm a")}{" "}
              – {format(new Date(appointment.schedule.endDateTime), "hh:mm a")}
            </p>
          </div>
        </div>

        {appointment.videoCallingId && appointment.videoCallingLink && (
          <Button
            className="w-full sm:w-auto"
            size="sm"
            onClick={handleJoinAppointment}
            disabled={isPending}
          >
            <Video className="mr-2 size-4" />
            {isPending ? "Joining..." : "Join consultation"}
          </Button>
        )}
      </div>
    </>
  );
};

export default AppointmentItem;
