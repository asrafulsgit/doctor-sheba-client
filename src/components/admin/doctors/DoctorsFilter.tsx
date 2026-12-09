import { Button } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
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
import { DOCTOR_DESIGNATIONS } from "@/constants/doctor/data";
import { useDebounce } from "@/hooks/useDebounce";
import useQueryManager from "@/hooks/UseQueryManager";
import { useSpecialties } from "@/lib/hooks/UseSpecialty";
import { Filter, Loader2, Search } from "lucide-react";
import React, { useEffect, useState } from "react";

const DoctorsFilter = () => {
  const { getQuery, setQuery } = useQueryManager();

  const [searchInput, setSearchInput] = useState(getQuery("searchTerm") ?? "");
  const debouncedSearch = useDebounce(searchInput, 1000);
  const isSearching = searchInput !== debouncedSearch;
  useEffect(() => {
    setQuery("searchTerm", debouncedSearch);
  }, [debouncedSearch]);

  return (
    <>
      <div className="w-full flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="flex gap-3 relative w-full">
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 
        text-muted-foreground"
          />
          <Input
            placeholder="Search doctors by name or specialty…"
            className="pl-9"
            onChange={(e) => setSearchInput(e.target.value)}
          />
          {isSearching && (
            <Loader2 className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
          )}

          <div className="flex gap-2 lg:hidden">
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
          className="hidden lg:flex md:items-center 
        md:gap-3"
        >
          <FilterContent />
        </div>
      </div>
    </>
  );
};

const FilterContent = () => {
  const { setQuery, getQuery, clearQuery } = useQueryManager();
  const { data, isLoading, isError, error } = useSpecialties();
  const specialties = data?.data ?? [];
  const gender = getQuery("gender");
  return (
    <>
      {" "}
      {specialties?.length > 0 && (
        <Combobox
          options={
            specialties?.map((s) => ({
              value: s?.title,
              label: s?.title,
            })) ?? []
          }
          value={getQuery("specialty") as string}
          onChange={(id) => setQuery("specialty", id)}
          placeholder="Select Specialty"
        />
      )}
      <Select
        value={gender ?? "all"}
        onValueChange={(value) => setQuery("gender", value)}
      >
        <SelectTrigger className="w-full" id="gender">
          <SelectValue placeholder="Any gender" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all" disabled>
            Any gender
          </SelectItem>
          <SelectItem value="FEMALE">Female</SelectItem>
          <SelectItem value="MALE">Male</SelectItem>
        </SelectContent>
      </Select>
      <Combobox
        options={
          DOCTOR_DESIGNATIONS?.map((d) => ({
            value: d,
            label: d,
          })) ?? []
        }
        value={getQuery("designation") as string}
        onChange={(id) => setQuery("designation", id)}
        placeholder="Select designation"
        className="w-full"
      />
      <Button
        variant="outline"
        onClick={clearQuery}
        className="text-muted-foreground"
      >
        Reset Filters
      </Button>
    </>
  );
};

export default DoctorsFilter;
