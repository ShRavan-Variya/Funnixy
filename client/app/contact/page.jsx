"use client";

import { useState } from "react";
import { PageHero } from "@/components/page-hero";
import { useStore } from "@/context/store-context";

export default function ContactPage() {
  const { notify } = useStore();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (event) => {
    event.preventDefault();
    notify("Contact form submitted");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <PageHero
        kicker="Contact"
        title="Need help before or after purchase?"
        description="Keep support visible to build trust and reduce checkout hesitation."
      />
      <section className="container-shell pb-14">
        <div className="grid gap-8 md:grid-cols-2">
          <form onSubmit={submit} className="glass-card rounded-[32px] p-6">
            <div className="space-y-4">
              <input className="w-full rounded-2xl border border-black/10 px-4 py-3" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input className="w-full rounded-2xl border border-black/10 px-4 py-3" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <textarea className="min-h-40 w-full rounded-2xl border border-black/10 px-4 py-3" placeholder="How can we help?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              <button className="rounded-full bg-[var(--primary)] px-6 py-3 font-semibold text-white">Send message</button>
            </div>
          </form>
          <div className="glass-card rounded-[32px] p-6">
            <h2 className="text-2xl font-semibold">Reach us</h2>
            <p className="mt-4 text-[var(--muted)]">care@funnixy.com</p>
            <p className="mt-2 text-[var(--muted)]">Mon-Sat, 10am to 7pm IST</p>
          </div>
        </div>
      </section>
    </>
  );
}
