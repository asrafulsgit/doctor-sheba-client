"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDebounce } from "@/hooks/useDebounce";
import useQueryManager from "@/hooks/UseQueryManager";
import { Filter, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export const paymentStatusOptions = [
  { value: "PENDING", label: "Pending" },
  { value: "PROCESSING", label: "Processing" },
  { value: "SUCCEEDED", label: "Succeded" },
  { value: "FAILED", label: "Failed" },
];

const RefundFilter = () => {
  const { setQuery, getQuery } = useQueryManager();

  const [searchInput, setSearchInput] = useState(getQuery("searchTerm") ?? "");
  const debouncedSearch = useDebounce(searchInput, 1000);
  const isSearching = searchInput !== debouncedSearch;
  useEffect(() => {
    setQuery("searchTerm", debouncedSearch);
  }, [debouncedSearch]);

  return (
    <div className="flex flex-col gap-3 pt-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="flex gap-3 relative w-full md:max-w-sm">
          <Input
            placeholder="Search by payment ID or refund ID…"
            value={searchInput ?? ""}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          {isSearching && (
            <Loader2 className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
          )}
          <div className="flex gap-2 md:hidden">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size={"icon"}>
                  <Filter />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Filters</DialogTitle>
                </DialogHeader>
                <FilterContent />
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <div
          className="hidden md:flex md:items-center 
        md:gap-3"
        >
          <FilterContent />
        </div>
      </div>
    </div>
  );
};

const FilterContent = () => {
  const { setQuery, getQuery, clearQuery } = useQueryManager();
  return (
    <div className="flex flex-col md:flex-row gap-3">
      <div className="flex flex-col md:flex-row gap-3">
        <Select
          defaultValue={getQuery("status") ?? ""}
          onValueChange={(v) => setQuery("status", v)}
        >
          <SelectTrigger>
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            {paymentStatusOptions.map((status) => (
              <SelectItem key={status.value} value={status.value}>
                {status.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Button
        variant="outline"
        onClick={clearQuery}
        className="self-start text-muted-foreground w-full"
      >
        Reset Filters
      </Button>
    </div>
  );
};

export default RefundFilter;
