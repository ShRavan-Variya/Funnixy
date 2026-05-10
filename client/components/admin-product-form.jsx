"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { useStore } from "@/context/store-context";

export function AdminProductForm() {
  const { token, notify } = useStore();
  const [form, setForm] = useState({
    name: "",
    slug: "",
    shortDescription: "",
    description: "",
    price: 0,
    compareAtPrice: 0,
    image: ""
  });

  const submit = async (event) => {
    event.preventDefault();
    try {
      await api.createProduct(
        {
          ...form,
          gallery: [form.image],
          benefits: ["Future-ready benefit"],
          ingredients: ["Future-ready ingredient"],
          howToUse: ["Add use directions"],
          faqs: [{ question: "How do I use it?", answer: "Add detailed answer." }]
        },
        token
      );
      notify("Product created");
      setForm({
        name: "",
        slug: "",
        shortDescription: "",
        description: "",
        price: 0,
        compareAtPrice: 0,
        image: ""
      });
    } catch (error) {
      notify(error.message);
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
      {Object.entries(form).map(([key, value]) => (
        <input
          key={key}
          className="rounded-2xl border border-black/10 px-4 py-3"
          placeholder={key}
          value={value}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        />
      ))}
      <button className="rounded-full bg-[var(--primary)] px-4 py-3 font-semibold text-white md:col-span-2">
        Add product
      </button>
    </form>
  );
}
