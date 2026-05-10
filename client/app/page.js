import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Sparkles, Truck } from "lucide-react";
import { api } from "@/lib/api";
import { ProductCard } from "@/components/product-card";
import { SectionShell } from "@/components/section-shell";
import { FaqList } from "@/components/faq-list";

const homeFaqs = [
  {
    question: "What makes Funnixy feel premium?",
    answer: "Fast-dissolving formats, clean routines, premium ingredients, and a trust-first D2C experience."
  },
  {
    question: "Are these products suitable for daily use?",
    answer: "They are designed for daily wellness routines, though individual needs should always be considered."
  },
  {
    question: "Is COD available?",
    answer: "Yes. COD, Razorpay, and Stripe-ready payment flows are built into the checkout architecture."
  }
];

export default async function HomePage() {
  const products = await api.getProducts();

  return (
    <>
      <section className="container-shell grid gap-10 py-10 md:grid-cols-[1.1fr_0.9fr] md:py-16">
        <div className="fade-up">
          <div className="pill">Clinically inspired wellness for everyday consistency</div>
          <h1 className="mt-6 font-[var(--font-display)] text-[clamp(3rem,8vw,6rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            Daily nutrition that looks premium and converts like a top D2C brand.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">
            Effervescent wellness tablets for digestion, radiance, and detox support. Fast routines,
            clean ingredients, and trust-first shopping built for mobile.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="rounded-full bg-[var(--primary)] px-6 py-3 font-semibold text-white">
              Shop Now
            </Link>
            <Link href="#results" className="rounded-full border border-black/10 px-6 py-3 font-semibold">
              See Results
            </Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="glass-card rounded-3xl p-4">
              <p className="text-2xl font-semibold">4.8/5</p>
              <p className="text-sm text-[var(--muted)]">Average customer rating</p>
            </div>
            <div className="glass-card rounded-3xl p-4">
              <p className="text-2xl font-semibold">100%</p>
              <p className="text-sm text-[var(--muted)]">Effervescent convenience</p>
            </div>
            <div className="glass-card rounded-3xl p-4">
              <p className="text-2xl font-semibold">Free</p>
              <p className="text-sm text-[var(--muted)]">Shipping above Rs. 999</p>
            </div>
          </div>
        </div>
        <div className="glass-card relative overflow-hidden rounded-[36px] p-4">
          <div className="absolute left-5 top-5 rounded-full bg-white/85 px-4 py-2 text-sm">
            Limited launch offer: 10% off with `WELCOME10`
          </div>
          <div className="relative aspect-[4/4.8] overflow-hidden rounded-[28px]">
            <Image
              src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80"
              alt="Premium wellness"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <SectionShell
        eyebrow="Best Sellers"
        title="Three hero products, each crafted for a clear daily outcome."
        description="Built for easy comparison and fast add-to-cart behavior on mobile and desktop."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Benefits"
        title="Benefits shoppers actually care about."
        description="Clear value props remove purchase friction and improve conversion."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: "Digestion & debloat", body: "ACV support in a clean, easy, non-harsh format." },
            { title: "Glow & confidence", body: "Glutathione + Biotin for visible radiance support." },
            { title: "Detox & reset", body: "Liver-supportive ingredients for lighter everyday routines." }
          ].map((benefit) => (
            <div key={benefit.title} className="glass-card rounded-[28px] p-6">
              <h3 className="text-xl font-semibold">{benefit.title}</h3>
              <p className="mt-3 text-[var(--muted)]">{benefit.body}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Trust Signals"
        title="Why customers feel safe buying from us."
        description="Designed to reduce hesitation and build purchase confidence."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "100% quality checked", body: "Premium ingredients with transparent positioning." },
            { icon: Truck, title: "Fast D2C shipping", body: "Quick dispatch with clean order tracking states." },
            { icon: Sparkles, title: "Routines people stick to", body: "Convenient effervescent format that feels rewarding." }
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="glass-card rounded-[28px] p-6">
              <Icon className="text-[var(--primary)]" />
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-[var(--muted)]">{body}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Results"
        title="Visible outcomes, presented like a premium brand."
        description="Use this section for before/after photography, creator UGC, or dermatologist-backed storytelling."
      >
        <div id="results" className="grid gap-6 md:grid-cols-2">
          <div className="glass-card rounded-[30px] p-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
              <Image
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80"
                alt="Wellness result visual"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="glass-card rounded-[30px] p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-[var(--primary)]">Social proof</p>
            <h3 className="mt-3 text-3xl font-semibold">“I reordered before finishing my first tube.”</h3>
            <p className="mt-4 text-[var(--muted)]">
              Customers mention taste, consistency, and visible routine benefits as the reason they come back.
            </p>
            <div className="mt-6 space-y-4">
              {[
                "4.9/5 average on Glutathione + Biotin",
                "Digestive comfort becomes part of the post-meal habit",
                "Simple tablet format removes the compliance barrier"
              ].map((line) => (
                <div key={line} className="rounded-2xl bg-[var(--accent)] px-4 py-3 text-sm">
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="FAQs"
        title="Helpful answers that unblock purchase decisions."
        description="Short, trust-building answers reduce drop-offs before checkout."
      >
        <FaqList items={homeFaqs} />
      </SectionShell>
    </>
  );
}
