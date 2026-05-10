"use client";

import Image from "next/image";
import Link from "next/link";
import { CartSummary } from "@/components/cart-summary";
import { PageHero } from "@/components/page-hero";
import { useStore } from "@/context/store-context";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart } = useStore();

  return (
    <>
      <PageHero
        kicker="Cart"
        title="A clean cart experience that keeps purchase momentum high."
        description="Fast edits, clear pricing, and a strong next-step CTA."
      />
      <section className="container-shell grid gap-8 pb-14 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          {cart.length === 0 ? (
            <div className="glass-card rounded-[28px] p-6">
              <p>Your cart is empty.</p>
              <Link href="/shop" className="mt-4 inline-block rounded-full bg-[var(--primary)] px-5 py-3 text-white">
                Continue shopping
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.slug} className="glass-card flex gap-4 rounded-[28px] p-4">
                <div className="relative h-24 w-24 overflow-hidden rounded-2xl">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-[var(--muted)]">Rs. {item.price}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.slug, item.quantity - 1)} className="rounded-full border border-black/10 px-3 py-1">-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.slug, item.quantity + 1)} className="rounded-full border border-black/10 px-3 py-1">+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.slug)} className="text-sm text-red-500">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <CartSummary />
      </section>
    </>
  );
}
