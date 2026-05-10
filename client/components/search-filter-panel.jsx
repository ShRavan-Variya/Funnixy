"use client";

import * as Slider from "@radix-ui/react-slider";
import { ChevronUp } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

const filterGroups = [
  {
    title: "Product Type",
    options: [
      { label: "Effervescents", count: 1 },
      { label: "Superfood Powder", count: 2 },
      { label: "Peanut Butters & Bars", count: 1 }
    ]
  },
  {
    title: "Ingredient",
    options: [
      { label: "Garcinia", count: 1 },
      { label: "Isabgol", count: 1 }
    ]
  },
  {
    title: "Solution",
    options: [
      { label: "Fat Burn", count: 1 },
      { label: "Hydration", count: 1 },
      { label: "Weight Loss", count: 1 }
    ]
  }
];

const minPrice = 0;
const maxPrice = 2000;

export function SearchFilterPanel({ gte = "", lte = "", searchtext = "", compact = false }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [priceRange, setPriceRange] = useState([
    gte === "" ? minPrice : Number(gte),
    lte === "" ? maxPrice : Number(lte)
  ]);

  useEffect(() => {
    setPriceRange([
      gte === "" ? minPrice : Number(gte),
      lte === "" ? maxPrice : Number(lte)
    ]);
  }, [gte, lte]);

  const updatePrice = (values) => {
    setPriceRange(values);

    const params = new URLSearchParams(searchParams.toString());

    params.set("gte", String(values[0]));
    params.set("lte", String(values[1]));
    params.set("searchtext", searchtext);

    router.push(`/search?${params.toString()}`);
  };

  return (
    <aside className={`${compact ? "bg-white p-0" : "rounded-2xl bg-[#f4f4f4] p-5"} text-[#433640]`}>
      <h2 className="text-[1.6rem] font-medium uppercase tracking-[-0.03em]">Filter By</h2>
      <div className="mt-5 divide-y divide-black/10">
        {filterGroups.map((group) => (
          <section key={group.title} className="py-5 first:pt-0">
            <div className="flex items-center justify-between">
              <h3 className="text-[1.45rem] font-medium tracking-[-0.04em]">{group.title}</h3>
              <ChevronUp size={28} strokeWidth={2.4} className="text-[#282828]" />
            </div>
            <div className="mt-5 space-y-2.5">
              {group.options.map((option) => (
                <label key={option.label} className="flex items-center justify-between gap-4 text-[1rem]">
                  <span className="flex min-w-0 items-center gap-2">
                    <input type="checkbox" className="h-3.5 w-3.5 rounded border-black/20" />
                    <span>{option.label}</span>
                  </span>
                  <span className="text-xs text-[#686068]">[{option.count}]</span>
                </label>
              ))}
            </div>
          </section>
        ))}
        <section className="py-5">
          <h3 className="text-[1.3rem] font-medium tracking-[-0.04em]">Price Range</h3>


          <div className="mt-6 px-1">
            <Slider.Root
              className="relative flex h-5 w-full touch-none select-none items-center"
              min={minPrice}
              max={maxPrice}
              step={50}
              value={priceRange}
              onValueChange={updatePrice}
            >
              <Slider.Track className="relative h-[3px] grow rounded-full bg-black/10">
                <Slider.Range className="absolute h-full rounded-full bg-[#433640]" />
              </Slider.Track>

              <Slider.Thumb className="block h-5 w-5 rounded-full border-2 border-[#433640] bg-white shadow-md transition hover:scale-110 focus:outline-none" />

              <Slider.Thumb className="block h-5 w-5 rounded-full border-2 border-[#433640] bg-white shadow-md transition hover:scale-110 focus:outline-none" />
            </Slider.Root>
          </div>

          <div className="mt-4 flex items-center justify-between text-[0.95rem]">
            <span>Rs. {priceRange[0]}</span>
            <span>Rs. {priceRange[1]}</span>
          </div>
        </section>
      </div>
    </aside>
  );
}
