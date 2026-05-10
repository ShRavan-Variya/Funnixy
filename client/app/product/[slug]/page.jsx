import Image from "next/image";
import { notFound } from "next/navigation";
import { FaqList } from "@/components/faq-list";
import { api } from "@/lib/api";
import { StickyPurchaseBar } from "@/components/sticky-purchase-bar";
import { ReviewList } from "@/components/review-list";

export default async function ProductDetailPage({ params }) {
  const product = await api.getProduct(params.slug);
  if (!product) notFound();

  return (
    <>
      <section className="container-shell grid gap-8 py-10 md:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-4">
          {product.gallery?.map((image) => (
            <div key={image} className="glass-card relative aspect-[4/4.4] overflow-hidden rounded-[32px]">
              <Image src={image} alt={product.name} fill className="object-cover" />
            </div>
          ))}
        </div>
        <div className="space-y-6">
          <div className="pill">{product.badge || "Premium Formula"}</div>
          <div>
            <h1 className="font-[var(--font-display)] text-4xl font-semibold">{product.name}</h1>
            <p className="mt-3 text-lg text-[var(--muted)]">{product.shortDescription}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-3xl font-semibold">Rs. {product.price}</span>
            {product.compareAtPrice ? (
              <span className="text-lg text-[var(--muted)] line-through">Rs. {product.compareAtPrice}</span>
            ) : null}
          </div>
          <div className="rounded-[28px] bg-[var(--accent)] p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">Why it wins</p>
            <p className="mt-3 leading-7 text-[var(--foreground)]">{product.description}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="glass-card rounded-[28px] p-5">
              <h3 className="font-semibold">Benefits</h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                {product.benefits?.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="glass-card rounded-[28px] p-5">
              <h3 className="font-semibold">Ingredients</h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                {product.ingredients?.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
          <div className="glass-card rounded-[28px] p-5">
            <h3 className="font-semibold">How to use</h3>
            <ol className="mt-3 space-y-2 text-sm text-[var(--muted)]">
              {product.howToUse?.map((item) => <li key={item}>{item}</li>)}
            </ol>
          </div>
        </div>
      </section>
      <section className="container-shell grid gap-8 pb-14 md:grid-cols-2">
        <div>
          <h2 className="mb-5 font-[var(--font-display)] text-3xl font-semibold">FAQs</h2>
          <FaqList items={product.faqs || []} />
        </div>
        <div>
          <h2 className="mb-5 font-[var(--font-display)] text-3xl font-semibold">Reviews</h2>
          <ReviewList reviews={product.reviews || []} />
        </div>
      </section>
      <StickyPurchaseBar product={product} />
    </>
  );
}
