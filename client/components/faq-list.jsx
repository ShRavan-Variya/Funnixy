"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FaqList({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const open = index === openIndex;
        return (
          <div key={item.question} className="glass-card rounded-3xl p-5">
            <button
              className="flex w-full items-center justify-between gap-4 text-left"
              onClick={() => setOpenIndex(open ? -1 : index)}
            >
              <span className="font-semibold">{item.question}</span>
              <ChevronDown
                size={18}
                className={`transition ${open ? "rotate-180" : ""}`}
              />
            </button>
            {open ? <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.answer}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
