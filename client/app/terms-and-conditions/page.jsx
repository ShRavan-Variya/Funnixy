import { PageHero } from "@/components/page-hero";

export default function TermsPage() {
  return (
    <>
      <PageHero kicker="Terms" title="Store terms and conditions starter." description="Use this page as the base for your legal review and production policy copy." />
      <section className="container-shell pb-14">
        <div className="glass-card rounded-[32px] p-8 text-[var(--muted)]">
          Orders are subject to stock availability, payment authorization, and review of shipping details.
        </div>
      </section>
    </>
  );
}
