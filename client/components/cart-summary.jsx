"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { useStore } from "@/context/store-context";

export function CartSummary({ checkout = false }) {
  const { totals, notify } = useStore();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const applyCoupon = async () => {
    try {
      const response = await api.validateCoupon({ code: coupon, subtotal: totals.subtotal });
      setDiscount(response.discount);
      notify(`${response.code} applied`);
    } catch (error) {
      notify(error.message);
    }
  };

  return (
    <aside className="glass-card rounded-[28px] p-6">
      <h3 className="text-xl font-semibold">Order summary</h3>
      <div className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>Rs. {totals.subtotal}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>{totals.shipping === 0 ? "Free" : `Rs. ${totals.shipping}`}</span>
        </div>
        <div className="flex justify-between text-[var(--primary)]">
          <span>Discount</span>
          <span>- Rs. {discount}</span>
        </div>
      </div>
      <div className="mt-5 flex gap-2">
        <input
          className="min-w-0 flex-1 rounded-full border border-black/10 px-4 py-3 text-sm"
          placeholder="Coupon code"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value.toUpperCase())}
        />
        <button onClick={applyCoupon} className="rounded-full border border-black/10 px-4 py-3 text-sm font-semibold">
          Apply
        </button>
      </div>
      <div className="mt-5 flex justify-between border-t border-black/10 pt-5 text-lg font-semibold">
        <span>Total</span>
        <span>Rs. {totals.total - discount}</span>
      </div>
      {!checkout ? (
        <a
          href="/checkout"
          className="mt-5 block rounded-full bg-[var(--primary)] px-4 py-3 text-center font-semibold text-white"
        >
          Proceed to checkout
        </a>
      ) : null}
    </aside>
  );
}
