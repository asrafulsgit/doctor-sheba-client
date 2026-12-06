"use client";

import { useCallback, useMemo } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

type QueryUpdates = Record<string, string | undefined>;
type SetQueriesOptions = { replace?: boolean };

function useQueryManager() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const getQuery = useCallback(
    (key: string) => searchParams.get(key),
    [searchParams],
  );

  const getAllQueries = useCallback(
    () => Object.fromEntries(searchParams.entries()),
    [searchParams],
  );

  const setQueries = useCallback(
    (updates: QueryUpdates, { replace = false }: SetQueriesOptions = {}) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (!value) params.delete(key);
        else params.set(key, value);
      }

      const qs = params.toString();
      const url = qs ? `${pathname}?${qs}` : pathname;

      if (replace) router.replace(url, { scroll: false });
      else router.push(url, { scroll: false });
    },
    [router, pathname, searchParams],
  );

  const setQuery = useCallback(
    (key: string, value?: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (!value) params.delete(key);
      else params.set(key, value);

      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname, searchParams],
  );

  const clearQuery = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [router, pathname]);

  return useMemo(
    () => ({ setQuery, setQueries, getQuery, getAllQueries, clearQuery }),
    [setQuery, setQueries, getQuery, getAllQueries, clearQuery],
  );
}

export default useQueryManager;
