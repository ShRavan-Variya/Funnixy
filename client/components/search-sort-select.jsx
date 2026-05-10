"use client";

import { useRouter, useSearchParams } from "next/navigation";

export const sortOptions = [
  { label: "Relevance", value: "relevance" },
  { label: "Price, Low to High", value: "priceAsc" },
  { label: "Price, High to Low", value: "priceDesc" }
];

export function SearchSortSelect({ sort = "relevance" }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateSort = (value) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <label className="flex items-center justify-end gap-3 text-sm font-semibold text-[var(--primary-strong)]">
      <span>Sort by</span>
      <select
        value={sort}
        onChange={(event) => updateSort(event.target.value)}
        className="min-w-[12rem] rounded-full border border-black/10 bg-white px-4 py-3 text-sm font-medium text-[var(--foreground)] outline-none transition focus:border-[var(--primary)]"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
