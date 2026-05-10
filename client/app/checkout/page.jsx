"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CartSummary } from "@/components/cart-summary";
import { PageHero } from "@/components/page-hero";
import { api } from "@/lib/api";
import { useStore } from "@/context/store-context";

const initialForm = {
  fullName: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India"
};

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, token, notify, setCart } = useStore();
  const [form, setForm] = useState(initialForm);
  const [paymentMethod, setPaymentMethod] = useState("COD");

  const placeOrder = async (event) => {
    event.preventDefault();
    if (!token) {
      notify("Please sign in before placing an order");
      router.push("/login");
      return;
    }

    try {
      await api.createOrder(
        {
          items: cart.map((item) => ({ productId: item._id, quantity: item.quantity })),
          shippingAddress: form,
          paymentMethod
        },
        token
      );
      setCart([]);
      notify("Order placed successfully");
      router.push("/dashboard");
    } catch (error) {
      notify(error.message);
    }
  };

  return (
    <>
      <PageHero
        kicker="Checkout"
        title="Optimized for trust, clarity, and fewer abandoned carts."
        description="COD and payment-gateway-ready architecture with a streamlined form."
      />
      <section className="container-shell grid gap-8 pb-14 md:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={placeOrder} className="glass-card rounded-[32px] p-6">
          <h2 className="text-2xl font-semibold">Delivery details</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {Object.entries(form).map(([key, value]) => (
              <input
                key={key}
                className={`rounded-2xl border border-black/10 px-4 py-3 ${key === "line1" || key === "line2" ? "md:col-span-2" : ""}`}
                placeholder={key}
                value={value}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              />
            ))}
          </div>
          <div className="mt-6">
            <h3 className="font-semibold">Payment method</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {["Razorpay", "Stripe", "COD"].map((option) => (
                <button
                  type="button"
                  key={option}
                  onClick={() => setPaymentMethod(option)}
                  className={`rounded-2xl border px-4 py-3 text-sm ${paymentMethod === option ? "border-[var(--primary)] bg-[var(--accent)]" : "border-black/10"}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          <button className="mt-6 w-full rounded-full bg-[var(--primary)] px-5 py-3 font-semibold text-white">
            Place order
          </button>
        </form>
        <CartSummary checkout />
      </section>
    </>
  );
}
