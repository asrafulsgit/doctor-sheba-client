"use client";

import { useCallback, useEffect } from "react";
import useQueryManager from "./UseQueryManager";
import { PaginationMeta } from "@/types/api-response";

const MAX_LIMIT = 100;

const toPositiveInt = (value: string | null, fallback: number) => {
  const n = Number.parseInt(value ?? "", 10);
  return n > 0 ? n : fallback;
};

const pageParam = (n: number) => (n > 1 ? String(n) : undefined);

export function usePagination(
  initialLimit = 10,
  { pageKey = "page", limitKey = "limit" } = {}
) {
  const { getQuery, setQueries } = useQueryManager();

  const page = toPositiveInt(getQuery(pageKey), 1);
  const limit = Math.min(toPositiveInt(getQuery(limitKey), initialLimit), MAX_LIMIT);

  const setPage = useCallback(
    (next: number) => setQueries({ [pageKey]: pageParam(next) }),
    [setQueries, pageKey]
  );

  const replacePage = useCallback(
    (next: number) => setQueries({ [pageKey]: pageParam(next) }, { replace: true }),
    [setQueries, pageKey]
  );

  const setLimit = useCallback(
    (next: number) =>
      setQueries({
        [limitKey]: next !== initialLimit ? String(next) : undefined,
        [pageKey]: undefined,
      }),
    [setQueries, limitKey, pageKey, initialLimit]
  );

  const setFilters = useCallback(
    (updates: Record<string, string | undefined>) =>
      setQueries({ ...updates, [pageKey]: undefined }),
    [setQueries, pageKey]
  );

  return { page, limit, setPage, replacePage, setLimit, setFilters };
}


export function usePageGuard(
  meta: PaginationMeta | null | undefined,
  { page, replacePage }: { page: number; replacePage: (page: number) => void }
) {
  const metaPage = meta?.page ?? 0;
  const totalPages = meta ? meta.totalPages ?? Math.ceil(meta.total / meta.limit) : 0;
  const isOutOfRange = !!meta && meta.total > 0 && metaPage > totalPages;

  useEffect(() => {
    if (isOutOfRange && metaPage === page) replacePage(totalPages);
  }, [isOutOfRange, metaPage, page, totalPages, replacePage]);

  return isOutOfRange;
}