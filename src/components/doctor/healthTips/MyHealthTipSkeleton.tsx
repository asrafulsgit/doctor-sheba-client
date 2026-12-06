import { Skeleton } from "@/components/ui/skeleton";

const MyHealthTipSkeleton = () => {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col space-y-4 rounded-xl border p-4 sm:p-5"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-2">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
            <Skeleton className="h-5 w-10" />
          </div>

          <div className="space-y-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>

          <Skeleton className="h-3 w-32" />

          <div className="mt-auto flex items-center justify-between border-t pt-4">
            <Skeleton className="h-6 w-24" />
            <div className="flex gap-2">
              <Skeleton className="size-9 rounded-md" />
              <Skeleton className="size-9 rounded-md" />
              <Skeleton className="size-9 rounded-md" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyHealthTipSkeleton;
