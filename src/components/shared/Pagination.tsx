import type { MouseEvent } from "react";
import { memo } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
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

const DEFAULT_PAGE_LIMITS = [6, 10, 20, 50] as const;

function getPageRange(
  total: number,
  current: number,
  sibling = 1,
): (number | "ellipsis")[] {
  const totalNumbers = sibling * 2 + 5;
  if (total <= totalNumbers)
    return Array.from({ length: total }, (_, index) => index + 1);

  const left = Math.max(current - sibling, 2);
  const right = Math.min(current + sibling, total - 1);
  const range: (number | "ellipsis")[] = [1];

  if (left > 2) range.push("ellipsis");
  for (let page = left; page <= right; page += 1) range.push(page);
  if (right < total - 1) range.push("ellipsis");
  range.push(total);
  return range;
}

interface PagerProps {
  meta?: PaginationMeta | null;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  className?: string;
  showSummary?: boolean;
  siblingCount?: number;
  limitOptions?: readonly number[];
}

const Pager = ({
  meta,
  onPageChange,
  onLimitChange,
  className,
  showSummary = true,
  siblingCount = 1,
  limitOptions = DEFAULT_PAGE_LIMITS,
}: PagerProps) => {
  if (!meta || meta.total === 0) return null;

  const { total, page, limit } = meta;
  const totalPages = meta.totalPages ?? Math.max(1, Math.ceil(total / limit));
  const isFirst = page <= 1;
  const isLast = page >= totalPages;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);
  const pages = getPageRange(totalPages, page, siblingCount);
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
        "mt-6 mb-24 flex flex-col gap-3 border-t border-border pt-4 sm:mb-0 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">Rows per page</span>
        <Select
          value={String(limit)}
          onValueChange={(value) => onLimitChange(Number(value))}
        >
          <SelectTrigger className="h-8 w-[4.75rem]" aria-label="Rows per page">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start">
            {limits.map((option) => (
              <SelectItem key={option} value={String(option)}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-4">
        {showSummary && (
          <p className="text-center text-xs text-muted-foreground sm:text-right">
            Showing <span className="font-medium text-foreground">{start}</span>
            –<span className="font-medium text-foreground">{end}</span> of{" "}
            <span className="font-medium text-foreground">{total}</span>
          </p>
        )}
        {totalPages > 1 && (
          <Pagination className="mx-0 w-auto justify-center sm:justify-end">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  aria-disabled={isFirst}
                  className={cn(isFirst && "pointer-events-none opacity-50")}
                  onClick={goTo(page - 1)}
                />
              </PaginationItem>
              {pages.map((p, i) =>
                p === "ellipsis" ? (
                  <PaginationItem key={`e-${i}`}>
                    <PaginationEllipsis />
                  </PaginationItem>
                ) : (
                  <PaginationItem key={p}>
                    <PaginationLink
                      href="#"
                      isActive={p === page}
                      onClick={goTo(p)}
                    >
                      {p}
                    </PaginationLink>
                  </PaginationItem>
                ),
              )}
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
