import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { ProductCard } from "@/components/product-card";
import { api } from "@/lib/api";
import { concernLinks, getConcernBySlug } from "@/lib/concerns";

export function generateStaticParams() {
  return concernLinks.map((concern) => ({
    slug: concern.href.split("/").pop()
  }));
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const concern = getConcernBySlug(slug);
  if (!concern) notFound();

  const products = await api.getProducts();

  return (
    <>
      <PageHero
        kicker="Shop by Concern"
        title={concern.label}
        description={`Explore formulas selected for ${concern.label.toLowerCase()} and build a routine that is easy to repeat.`}
      />
      <section className="container-shell pb-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="pill">{products.length} product recommendations</div>
          <a href="/collections" className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold">
            All categories
          </a>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
