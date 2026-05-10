"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { SearchFilterPanel } from "@/components/search-filter-panel";
import { sortOptions } from "@/components/search-sort-select";

export function SearchMobileActions({ gte = "", lte = "", searchtext = "", sort = "relevance" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sheet, setSheet] = useState(null);

  const closeSheet = () => setSheet(null);

  const updateSort = (value) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    router.push(`/search?${params.toString()}`);
    closeSheet();
  };

  const clearFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("gte", "");
    params.set("lte", "");
    router.push(`/search?${params.toString()}`);
    closeSheet();
  };

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-black/10 bg-[var(--accent-strong)] text-[var(--primary-strong)] lg:hidden">
        <button
          type="button"
          onClick={() => setSheet("sort")}
          className="flex items-center justify-center gap-2 py-4 text-sm font-bold"
        >
          <span className="text-base">↕</span>
          Sort
        </button>
        <button
          type="button"
          onClick={() => setSheet("filter")}
          className="flex items-center justify-center gap-2 border-l border-[var(--primary-strong)]/30 py-4 text-sm font-bold"
        >
          <SlidersHorizontal size={16} />
          Filter
        </button>
      </div>

      <div
        className={`fixed inset-0 z-[70] bg-black/35 transition-opacity duration-300 lg:hidden ${
          sheet ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeSheet}
      />
      <div
        className={`fixed inset-x-0 bottom-0 z-[80] max-h-[82dvh] overflow-y-auto rounded-t-[28px] bg-white shadow-[0_-24px_80px_rgba(16,33,23,0.22)] transition-transform duration-300 lg:hidden ${
          sheet ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <button
          type="button"
          aria-label="Close sheet"
          onClick={closeSheet}
          className="absolute left-1/2 top-0 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black text-white"
        >
          <X size={24} strokeWidth={1.8} />
        </button>

        {sheet === "filter" ? (
          <div className="p-4 pb-24">
            <SearchFilterPanel gte={gte} lte={lte} searchtext={searchtext} compact />
            <div className="fixed inset-x-0 bottom-0 z-[90] grid grid-cols-2 gap-4 border-t border-black/10 bg-white p-4">
              <button
                type="button"
                onClick={clearFilters}
                className="border border-black px-4 py-3 text-sm font-bold"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={closeSheet}
                className="bg-[var(--accent-strong)] px-4 py-3 text-sm font-bold text-[var(--primary-strong)]"
              >
                Apply
              </button>
            </div>
          </div>
        ) : null}

        {sheet === "sort" ? (
          <div className="p-5 pb-8">
            <h2 className="text-2xl font-semibold tracking-[-0.04em] text-[var(--primary-strong)]">Sort By</h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-black/10">
              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateSort(option.value)}
                  className={`flex w-full items-center justify-between border-b border-black/10 px-4 py-4 text-left text-sm last:border-b-0 ${
                    sort === option.value
                      ? "bg-[var(--accent)] font-bold text-[var(--primary-strong)]"
                      : "bg-white font-medium"
                  }`}
                >
                  {option.label}
                  {sort === option.value ? <span>✓</span> : null}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}
