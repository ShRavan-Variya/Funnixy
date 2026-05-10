import { api } from "@/lib/api";
import { PageHero } from "@/components/page-hero";
import { ProductCard } from "@/components/product-card";

export default async function ShopPage({ searchParams }) {
  const products = await api.getProducts();
  const sort = searchParams?.sort || "featured";
  const sortedProducts = [...products].sort((a, b) => {
    if (sort === "priceAsc") return a.price - b.price;
    if (sort === "priceDesc") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <>
      <PageHero
        kicker="Shop"
        title="Clean, conversion-first product discovery."
        description="Ready for future categories, filters, bundles, and subscription blocks."
      />
      <section className="container-shell pb-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="pill">3 products live now, scalable for more later</div>
          <div className="flex gap-3 text-sm">
            <a href="/shop?sort=featured" className="rounded-full border border-black/10 px-4 py-2">Featured</a>
            <a href="/shop?sort=priceAsc" className="rounded-full border border-black/10 px-4 py-2">Price Low-High</a>
            <a href="/shop?sort=priceDesc" className="rounded-full border border-black/10 px-4 py-2">Price High-Low</a>
            <a href="/shop?sort=rating" className="rounded-full border border-black/10 px-4 py-2">Top Rated</a>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {sortedProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
