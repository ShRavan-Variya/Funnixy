import { PageHero } from "@/components/page-hero";

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero kicker="Privacy Policy" title="Privacy-first language, ready for legal refinement." description="This starter page is included so the storefront feels complete and trustworthy from day one." />
      <section className="container-shell pb-14">
        <div className="glass-card rounded-[32px] p-8 text-[var(--muted)]">
          We collect only the information needed to process orders, improve customer experience, and provide support.
        </div>
      </section>
    </>
  );
}
