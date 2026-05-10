import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { concernLinks } from "@/lib/concerns";

export default function CollectionsPage() {
  return (
    <>
      <PageHero
        kicker="Shop by Concern"
        title="Categories"
        description="Choose the wellness goal you want to support and explore formulas made for that routine."
      />
      <section className="container-shell grid gap-4 pb-14 sm:grid-cols-2 lg:grid-cols-3">
        {concernLinks.map((concern) => (
          <Link
            key={concern.href}
            href={concern.href}
            className="group rounded-[28px] border border-black/10 bg-white p-6 shadow-[0_18px_50px_rgba(11,31,20,0.06)] transition hover:-translate-y-1 hover:border-[var(--primary)]"
          >
            <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--primary)]">
              Concern
            </span>
            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[var(--foreground)]">
              {concern.label}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              View products and daily wellness support for {concern.label.toLowerCase()}.
            </p>
            <span className="mt-6 inline-flex rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--primary-strong)] transition group-hover:bg-[var(--primary)] group-hover:text-white">
              Explore
            </span>
          </Link>
        ))}
      </section>
    </>
  );
}
