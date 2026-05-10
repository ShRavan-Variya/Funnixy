export function SectionShell({ eyebrow, title, description, children }) {
  return (
    <section className="container-shell py-12 md:py-16">
      {eyebrow ? <div className="pill mb-4">{eyebrow}</div> : null}
      <div className="mb-8 max-w-2xl">
        <h2 className="section-title font-[var(--font-display)]">{title}</h2>
        {description ? <p className="mt-4 text-lg text-[var(--muted)]">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}
