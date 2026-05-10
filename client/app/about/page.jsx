import { PageHero } from "@/components/page-hero";

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About"
        title="Built for modern wellness routines, not cluttered supplement cabinets."
        description="Funnixy is positioned as a premium D2C nutrition brand focused on consistency, clean experiences, and shopper trust."
      />
      <section className="container-shell pb-14">
        <div className="glass-card rounded-[32px] p-8 text-[var(--muted)]">
          We build effervescent wellness products that feel easier to adopt, simpler to stick with, and more elevated to buy.
        </div>
      </section>
    </>
  );
}
