"use client";

import { ProductCard } from "@/components/product-card";
import { PageHero } from "@/components/page-hero";
import { useStore } from "@/context/store-context";

export default function WishlistPage() {
  const { wishlist } = useStore();

  return (
    <>
      <PageHero
        kicker="Wishlist"
        title="A lightweight saved-products flow for future remarketing and re-engagement."
        description="Move any saved product into the cart in a single step."
      />
      <section className="container-shell pb-14">
        <div className="grid gap-6 md:grid-cols-3">
          {wishlist.length ? wishlist.map((product) => <ProductCard key={product.slug} product={product} />) : <p className="text-[var(--muted)]">No saved products yet.</p>}
        </div>
      </section>
    </>
  );
}
