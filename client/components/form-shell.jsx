export function FormShell({ title, subtitle, children }) {
  return (
    <section className="container-shell py-10">
      <div className="mx-auto max-w-xl rounded-[32px] border border-black/5 bg-white/90 p-8 shadow-[var(--shadow)]">
        <h1 className="font-[var(--font-display)] text-3xl font-semibold">{title}</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}
