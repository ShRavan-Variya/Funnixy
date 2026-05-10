"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { api } from "@/lib/api";
import { useStore } from "@/context/store-context";

export default function DashboardPage() {
  const { user, token, wishlist, logout } = useStore();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!token) return;
    api.getMyOrders(token).then(setOrders).catch(() => setOrders([]));
  }, [token]);

  return (
    <>
      <PageHero
        kicker="Dashboard"
        title="A simple customer area for trust, reorders, and retention."
        description="Profile, order history, saved addresses, and wishlist-ready scaffolding."
      />
      <section className="container-shell grid gap-6 pb-14 md:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4">
          <div className="glass-card rounded-[28px] p-6">
            <h2 className="text-xl font-semibold">Profile details</h2>
            <p className="mt-3 text-sm text-[var(--muted)]">{user?.name || "Guest User"}</p>
            <p className="text-sm text-[var(--muted)]">{user?.email || "Sign in to sync your account"}</p>
            <button onClick={logout} className="mt-4 rounded-full border border-black/10 px-4 py-2 text-sm">
              Log out
            </button>
          </div>
          <div className="glass-card rounded-[28px] p-6">
            <h2 className="text-xl font-semibold">Saved addresses</h2>
            <p className="mt-3 text-sm text-[var(--muted)]">
              Persisted address management can be expanded from the user schema already included in the API.
            </p>
          </div>
          <div className="glass-card rounded-[28px] p-6">
            <h2 className="text-xl font-semibold">Wishlist</h2>
            <p className="mt-3 text-sm text-[var(--muted)]">{wishlist.length} saved products</p>
            <Link href="/wishlist" className="mt-4 inline-block rounded-full bg-[var(--primary)] px-4 py-2 text-sm text-white">
              View wishlist
            </Link>
          </div>
        </div>
        <div className="glass-card rounded-[28px] p-6">
          <h2 className="text-2xl font-semibold">Order history</h2>
          <div className="mt-5 space-y-4">
            {orders.length === 0 ? (
              <p className="text-sm text-[var(--muted)]">No orders yet or API not connected.</p>
            ) : (
              orders.map((order) => (
                <div key={order._id} className="rounded-[24px] border border-black/10 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">Order #{order._id.slice(-6)}</p>
                      <p className="text-sm text-[var(--muted)]">{order.orderStatus}</p>
                    </div>
                    <p className="font-semibold">Rs. {order.total}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}
