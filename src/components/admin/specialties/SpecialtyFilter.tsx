"use client";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/useDebounce";
import useQueryManager from "@/hooks/UseQueryManager";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

const SpecialtyFilter = () => {
  const { setQuery, getQuery } = useQueryManager();

  const [searchInput, setSearchInput] = useState(getQuery("searchTerm") ?? "");
  const debouncedSearch = useDebounce(searchInput, 1000);
  const isSearching = searchInput !== debouncedSearch;
  useEffect(() => {
    setQuery("searchTerm", debouncedSearch);
  }, [debouncedSearch]);

  return (
    <div className="flex pt-5 gap-3 relative w-full">
      <Input
        placeholder="Search by name…"
        value={searchInput ?? ""}
        onChange={(e) => setSearchInput(e.target.value)}
      />
      {isSearching && (
        <Loader2 className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
      )}
    </div>
  );
};

export default SpecialtyFilter;
