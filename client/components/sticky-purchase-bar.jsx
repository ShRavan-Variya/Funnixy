"use client";

import Link from "next/link";
import { useStore } from "@/context/store-context";

export function StickyPurchaseBar({ product }) {
  const { addToCart } = useStore();

  return (
    <div className="sticky bottom-3 z-30 px-3">
      <div className="container-shell flex items-center justify-between rounded-full bg-[var(--badge-background)] px-4 py-3 text-white shadow-2xl">
        <div>
          <p className="text-sm">{product.name}</p>
          <p className="text-xs text-white/70">Limited offer live today</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => addToCart(product)}
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[var(--badge-background)]"
          >
            Add to Cart
          </button>
          <Link href="/checkout" className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold">
            Buy Now
          </Link>
        </div>
      </div>
    </div>
  );
}
