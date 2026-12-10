"use client";
import { getSchedulesByDay } from "@/helpers/getSchedulesByDay";
import useQueryManager from "@/hooks/UseQueryManager";
import {
  ScheduledSchedule,
  useDeleteDoctorSchedules,
  useDoctorScheduledSchedules,
} from "@/lib/hooks/schedule";
import { DoctorAvailableSchedulesFilters } from "@/lib/query/query-keys";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarDays, CheckCircle2, Circle } from "lucide-react";
import { useState } from "react";
import SchedulesSkeleton from "./SchedulesSkeleton";
import { EmptyState } from "@/components/shared/PageState";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const ScheduledSchedules = () => {
  const { getAllQueries } = useQueryManager();
  const [selectedSchedules, setSelectedules] = useState<string[]>([]);
  const allQueries: DoctorAvailableSchedulesFilters = getAllQueries();
  const { data, isLoading, isError, error } =
    useDoctorScheduledSchedules(allQueries);
  const schedules = data?.data ?? [];
  const formattedSchedules = schedules.length
    ? getSchedulesByDay(schedules)
    : [];
  const { mutate: deleteSchedules, isPending } = useDeleteDoctorSchedules();
  const toggleSlot = (id: string) => {
    setSelectedules((prev) =>
      prev.includes(id)
        ? prev.filter((slotId) => slotId !== id)
        : [...prev, id],
    );
  };

  const handleDeleteSchedules = () => {
    if (!selectedSchedules.length) return;
    deleteSchedules(
      { schedules: selectedSchedules },
      {
        onSuccess: () => {
          toast.success("Schedules deleted");
        },
        onError: (err: any) => {
          toast.error(err?.message || "Error while deleting schedules!");
        },
      },
    );
  };

  if (isLoading) return <SchedulesSkeleton />;
  if (isError || !schedules.length)
    return (
      <EmptyState
        title={
          isError
            ? "Unable to load scheduled slots"
            : "No scheduled slots found"
        }
        description={
          isError
            ? error.message
            : "When you have scheduled slots, they'll show up here."
        }
      />
    );
  return (
    <div>
      <div className="grid gap-2 sm:gap-3 grid-cols-2  sm:grid-cols-3 lg:grid-cols-4">
        {formattedSchedules.map(({ date, schedules }) => {
          return (
            <article
              key={date}
              className={cn(
                "rounded-2xl border border-border bg-card p-2 sm:p-5 shadow-soft transition",
              )}
            >
              <header className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1 sm:gap-2">
                  <CalendarDays className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-primary" />
                  <p className="text-sm font-semibold text-foreground">
                    {format(date, "EEE, d MMMM yyyy")}
                  </p>
                </div>
              </header>
              <div className="flex flex-col gap-2">
                {schedules.map((s: ScheduledSchedule) => {
                  const selected = selectedSchedules.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleSlot(s.id)}
                      disabled={s.isBooked}
                      className={cn(
                        "flex justify-start items-center gap-1 sm:gap-1.5 rounded-lg border px-1.5 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm transition",
                        selected
                          ? "border-border cursor-pointer bg-surface text-foreground hover:border-primary/50 hover:bg-primary-soft"
                          : s.isBooked
                            ? "border-destructive cursor-not-allowed bg-destructive text-destructive-foreground shadow-sm"
                            : "border-primary cursor-pointer bg-primary text-primary-foreground shadow-sm",
                      )}
                    >
                      {selected ? (
                        <Circle className="h-3 sm:h-3.5  w-3 sm:w-3.5" />
                      ) : (
                        <CheckCircle2 className="h-3 sm:h-3.5  w-3 sm:w-3.5" />
                      )}
                      {format(s.startDateTime, "hh:mm a")} –{" "}
                      {format(s.endDateTime, "hh:mm a")}
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
      <div className="flex justify-end mt-3">
        <Button
          size="sm"
          variant={"destructive"}
          onClick={handleDeleteSchedules}
          disabled={!selectedSchedules.length}
        >
          {isPending ? "Deleting..." : "Delete schedules"}
        </Button>
      </div>
    </div>
  );
};

export default ScheduledSchedules;
