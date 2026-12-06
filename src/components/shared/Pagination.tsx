import type { MouseEvent } from "react";
import { memo } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { PaginationMeta } from "@/types/api-response";

const DEFAULT_PAGE_LIMITS = [1, 2, 6, 10, 20, 50] as const;

// A fixed-size window of page numbers that follows the current page and
// stops at the edges: 1 -> [1,2,3], 3 -> [2,3,4], 5 -> [4,5,6], last -> [18,19,20].
function getVisiblePages(totalPages: number, current: number, size = 3): number[] {
  const count = Math.min(size, totalPages);
  const start = Math.min(
    Math.max(current - Math.floor(count / 2), 1),
    totalPages - count + 1,
  );
  return Array.from({ length: count }, (_, i) => start + i);
}

interface PagerProps {
  meta?: PaginationMeta | null;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  className?: string;
  showSummary?: boolean;
  visiblePages?: number;
  limitOptions?: readonly number[];
}

const Pager = ({
  meta,
  onPageChange,
  onLimitChange,
  className,
  showSummary = true,
  visiblePages = 3,
  limitOptions = DEFAULT_PAGE_LIMITS,
}: PagerProps) => {
  if (!meta || meta.total === 0) return null;

  const { total, page, limit } = meta;
  const totalPages = meta.totalPages ?? Math.max(1, Math.ceil(total / limit));
  const isFirst = page <= 1;
  const isLast = page >= totalPages;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);
  const pages = getVisiblePages(totalPages, page, visiblePages);
  const limits = Array.from(new Set([limit, ...limitOptions])).sort(
    (a, b) => a - b,
  );

  const goTo = (p: number) => (e: MouseEvent) => {
    e.preventDefault();
    if (p >= 1 && p <= totalPages && p !== page) onPageChange(p);
  };

  return (
    <div
      className={cn(
        "mt-6 mb-2 flex  gap-3 border-t border-border pt-4 sm:mb-0 sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <span className="hidden sm:block text-xs text-muted-foreground">Rows</span>
        <Select
          value={String(limit)}
          onValueChange={(value) => onLimitChange(Number(value))}
        >
          <SelectTrigger className="max-w-17" aria-label="Rows per page">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start" className="max-w-17">
            {limits.map((option) => (
              <SelectItem key={option} value={String(option)}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex w-full sm:items-center text-right justify-end sm:gap-4">
        {showSummary && (
          <p className="hidden sm:block text-center text-xs text-muted-foreground sm:text-right">
            Showing <span className="font-medium text-foreground">{start}</span>
            –<span className="font-medium text-foreground">{end}</span> of{" "}
            <span className="font-medium text-foreground">{total}</span>
          </p>
        )}
        {totalPages > 1 && (
          <Pagination className="mx-0 w-auto justify-end">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  aria-disabled={isFirst}
                  className={cn(isFirst && "pointer-events-none opacity-50")}
                  onClick={goTo(page - 1)}
                />
              </PaginationItem>
              {pages.map((p) => (
                <PaginationItem key={p}>
                  <PaginationLink
                    href="#"
                    isActive={p === page}
                    onClick={goTo(p)}
                  >
                    {p}
                  </PaginationLink>
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext
                  href="#"
                  aria-disabled={isLast}
                  className={cn(isLast && "pointer-events-none opacity-50")}
                  onClick={goTo(page + 1)}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
      </div>
    </div>
  );
};

export default memo(Pager);