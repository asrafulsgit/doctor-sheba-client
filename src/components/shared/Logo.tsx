import { cn } from "@/lib/utils";
import { Stethoscope } from "lucide-react";

export function Logo({
  compact = false,
  isHidden = false,
  className,
}: {
  compact?: boolean;
  isHidden?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-semibold tracking-tight text-foreground",
        className,
      )}
    >
      <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
        <Stethoscope className="size-5" />
      </span>
      {compact ? (
        <span className={isHidden ? "hidden sm:block" : "sr-only "}>DoctorSheba</span>
      ) : (
        <span className={isHidden ? "hidden sm:block text-[18px]" : "text-[18px]"}>
          Doctor<span className="text-primary">Sheba</span>
        </span>
      )}
    </span>
  );
}
