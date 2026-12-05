"use client";

import { useCallback, useMemo } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

function useQueryManager() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const getQuery = useCallback(
    (key: string) => searchParams.get(key),
    [searchParams]
  );

  const getAllQueries = useCallback(
    () => Object.fromEntries(searchParams.entries()),
    [searchParams]
  );

  const setQuery = useCallback(
    (key: string, value?: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (!value) params.delete(key);
      else params.set(key, value);

      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const clearQuery = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [router, pathname]);

  return useMemo(
    () => ({ setQuery, getQuery, getAllQueries, clearQuery }),
    [setQuery, getQuery, getAllQueries, clearQuery]
  );
}

export default useQueryManager;