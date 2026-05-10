"use client";

import { useEffect, useState } from "react";
import { PageHero } from "@/components/page-hero";
import { api } from "@/lib/api";
import { useStore } from "@/context/store-context";

export default function AdminOrdersPage() {
  const { token } = useStore();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!token) return;
    api.getOrders(token).then(setOrders).catch(() => setOrders([]));
  }, [token]);

  return (
    <>
      <PageHero kicker="Admin" title="Manage orders" description="Basic order tracking, status visibility, and payment-state scaffolding." />
      <section className="container-shell pb-14">
        <div className="glass-card rounded-[32px] p-6">
          <div className="space-y-4">
            {orders.length === 0 ? (
              <p className="text-[var(--muted)]">No admin order data yet or admin auth not active.</p>
            ) : (
              orders.map((order) => (
                <div key={order._id} className="rounded-2xl border border-black/10 p-4">
                  <p className="font-semibold">#{order._id.slice(-6)}</p>
                  <p className="text-sm text-[var(--muted)]">{order.user?.email || "Guest checkout"}</p>
                  <p className="text-sm text-[var(--muted)]">{order.orderStatus} • {order.paymentStatus}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}
