"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { useStore } from "@/context/store-context";

export function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const wished = wishlist.some((item) => item.slug === product.slug);

  return (
    <div className="glass-card group overflow-hidden rounded-[28px]">
      <div className="relative aspect-[4/4.3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <button
          onClick={() => toggleWishlist(product)}
          className="absolute right-4 top-4 rounded-full bg-white/90 p-2"
        >
          <Heart size={18} fill={wished ? "currentColor" : "none"} />
        </button>
        <div className="absolute left-4 top-4 rounded-full bg-[var(--badge-background)] px-3 py-1 text-xs text-[var(--badge-foreground)]">
          {product.badge || "Premium Pick"}
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link href={`/product/${product.slug}`} className="text-lg font-semibold">
              {product.name}
            </Link>
            <p className="mt-1 text-sm text-[var(--muted)]">{product.shortDescription}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
          <Star size={16} fill="currentColor" className="text-[var(--rating)]" />
          <span>{product.rating}</span>
          <span>({product.reviewCount} reviews)</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-semibold">Rs. {product.price}</span>
            {product.compareAtPrice ? (
              <span className="ml-2 text-sm text-[var(--muted)] line-through">
                Rs. {product.compareAtPrice}
              </span>
            ) : null}
          </div>
          <button
            onClick={() => addToCart(product)}
            className="rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--primary-strong)]"
          >
            Quick Add
          </button>
        </div>
      </div>
    </div>
  );
}
