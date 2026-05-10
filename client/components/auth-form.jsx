"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/api";
import { useStore } from "@/context/store-context";

export function AuthForm({ mode = "login" }) {
  const router = useRouter();
  const { login, notify } = useStore();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      if (mode === "forgot") {
        const response = await api.forgotPassword({ email: form.email });
        notify(response.message);
      } else {
        await login(form, mode);
        router.push("/dashboard");
      }
    } catch (error) {
      notify(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      {mode === "register" ? (
        <input
          className="w-full rounded-2xl border border-black/10 px-4 py-3"
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      ) : null}
      <input
        className="w-full rounded-2xl border border-black/10 px-4 py-3"
        placeholder="Email"
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      {mode !== "forgot" ? (
        <input
          className="w-full rounded-2xl border border-black/10 px-4 py-3"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
      ) : null}
      <button className="w-full rounded-full bg-[var(--primary)] px-4 py-3 font-semibold text-white">
        {loading ? "Please wait..." : mode === "register" ? "Create account" : mode === "forgot" ? "Send reset link" : "Sign in"}
      </button>
      <div className="text-sm text-[var(--muted)]">
        {mode === "login" ? <Link href="/forgot-password">Forgot password?</Link> : null}
      </div>
    </form>
  );
}
