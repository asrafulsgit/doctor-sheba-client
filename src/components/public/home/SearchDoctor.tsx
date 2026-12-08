"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSpecialties } from "@/lib/hooks/UseSpecialty";
import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const SearchDoctor = () => {
  const router = useRouter();
  const [q, setQ] = useState("");
  const { data, isLoading, isError, error } = useSpecialties({ limit: "5" });
  const specialties = data?.data ?? [];

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q) return;
    router.push(`/doctors?searchTerm=${q}`);
  };
  return (
    <form onSubmit={submitSearch} className="mt-8 lg:max-w-lg">
      <div
        className="flex items-center gap-1 sm:gap-2 rounded-2xl border border-border bg-card p-1 sm:p-2 shadow-card 
      transition-shadow focus-within:border-primary/50 focus-within:shadow-elevated"
      >
        <Search className="ml-1 sm:ml-3 h-4 sm:h-5 w-4 sm:w-5 shrink-0 text-muted-foreground" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search doctors, e.g. cardiologist"
          className="h-6 border-0 p-0 sm:p-2.5 bg-transparent shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
          aria-label="Search doctors"
        />
        <Button
          type="submit"
          size="lg"
          className="shrink-0 rounded-xl px-2 sm:px-8 h-8 sm:h-10"
        >
          Find doctors
        </Button>
      </div>
      {specialties?.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">Popular:</span>
          {specialties?.map((s) => (
            <Link
              key={s.id}
              href={`/doctors?specialty=${s.title}`}
              className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
            >
              {s.title}
            </Link>
          ))}
        </div>
      )}
    </form>
  );
};

export default SearchDoctor;
