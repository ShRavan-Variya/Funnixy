export function PageHero({ title, description, kicker }) {
  return (
    <section className="container-shell py-10 md:py-14">
      <div className="glass-card rounded-[32px] px-6 py-10 md:px-10">
        <div className="pill mb-4">{kicker}</div>
        <h1 className="section-title max-w-3xl font-[var(--font-display)]">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">{description}</p>
      </div>
    </section>
  );
}
