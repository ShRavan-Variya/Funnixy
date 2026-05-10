"use client";

import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SearchPageBar({ searchtext = "", gte = "", lte = "" }) {
  const router = useRouter();
  const [value, setValue] = useState(searchtext);

  const submitSearch = (event) => {
    event.preventDefault();
    const params = new URLSearchParams({
      gte,
      lte,
      searchtext: value.trim()
    });
    router.push(`/search?${params.toString()}`);
  };

  const clearSearch = () => {
    setValue("");
    const params = new URLSearchParams({
      gte,
      lte,
      searchtext: ""
    });
    router.push(`/search?${params.toString()}`);
  };

  return (
    <form
      onSubmit={submitSearch}
      className="flex w-full items-center gap-3 rounded-full border border-[color-mix(in_srgb,var(--primary)_20%,transparent)] bg-[var(--accent)] px-4 py-2.5"
    >
      <Search size={20} strokeWidth={1.8} className="shrink-0 text-[var(--muted)]" />
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search products"
        className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
      />
      <button
        type="button"
        aria-label="Clear search"
        onClick={clearSearch}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition hover:bg-white"
      >
        <X size={18} strokeWidth={1.9} />
      </button>
    </form>
  );
}
