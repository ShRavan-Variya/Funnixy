import { ProductCard } from "@/components/product-card";
import { SearchFilterPanel } from "@/components/search-filter-panel";
import { SearchMobileActions } from "@/components/search-mobile-actions";
import { SearchPageBar } from "@/components/search-page-bar";
import { SearchSortSelect } from "@/components/search-sort-select";
import { api } from "@/lib/api";

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const searchtext = params?.searchtext || "";
  const gte = params?.gte || "";
  const lte = params?.lte || "";
  const sort = params?.sort || "relevance";
  const products = await api.getProducts();

  const normalizedSearch = searchtext.trim().toLowerCase();
  const min = gte === "" ? Number.NEGATIVE_INFINITY : Number(gte);
  const max = lte === "" ? Number.POSITIVE_INFINITY : Number(lte);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = normalizedSearch
      ? [product.name, product.shortDescription, product.description, product.slug]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearch)
      : true;
    const matchesPrice = product.price >= min && product.price <= max;
    return matchesSearch && matchesPrice;
  });
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === "priceAsc") return a.price - b.price;
    if (sort === "priceDesc") return b.price - a.price;
    return 0;
  });

  return (
    <section className="container-shell grid gap-8 py-10 pb-24 lg:grid-cols-[19rem_1fr] lg:pb-14">
      <div className="hidden lg:block">
        <SearchFilterPanel gte={gte} lte={lte} searchtext={searchtext} />
      </div>
      <div>
        <div className="mb-6 grid gap-5 xl:grid-cols-[minmax(16rem,0.72fr)_minmax(22rem,1fr)] xl:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">Search</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em]">
              {searchtext ? `Results for "${searchtext}"` : "Search products"}
            </h1>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {sortedProducts.length} product{sortedProducts.length === 1 ? "" : "s"} found
            </p>
          </div>
          <SearchPageBar searchtext={searchtext} gte={gte} lte={lte} />
        </div>
        <div className="mb-6 hidden justify-end lg:flex">
          <SearchSortSelect sort={sort} />
        </div>
        {sortedProducts.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {sortedProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-[28px] border border-black/10 bg-white p-8">
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">No products found</h2>
            <p className="mt-2 text-[var(--muted)]">Try a different search term or adjust the price range.</p>
          </div>
        )}
      </div>
      <SearchMobileActions gte={gte} lte={lte} searchtext={searchtext} sort={sort} />
    </section>
  );
}
