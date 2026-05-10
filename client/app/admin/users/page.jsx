"use client";

import { useEffect, useState } from "react";
import { PageHero } from "@/components/page-hero";
import { api } from "@/lib/api";
import { useStore } from "@/context/store-context";

export default function AdminUsersPage() {
  const { token } = useStore();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!token) return;
    api.getUsers(token).then(setUsers).catch(() => setUsers([]));
  }, [token]);

  return (
    <>
      <PageHero kicker="Admin" title="View users" description="Customer visibility for support, retention, and CRM handoff readiness." />
      <section className="container-shell pb-14">
        <div className="glass-card rounded-[32px] p-6">
          <div className="space-y-4">
            {users.length === 0 ? (
              <p className="text-[var(--muted)]">No admin user data yet or admin auth not active.</p>
            ) : (
              users.map((user) => (
                <div key={user._id} className="rounded-2xl border border-black/10 p-4">
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-sm text-[var(--muted)]">{user.email}</p>
                  <p className="text-sm text-[var(--muted)]">{user.role}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}
