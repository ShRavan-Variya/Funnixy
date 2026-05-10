import { PageHero } from "@/components/page-hero";

export default function RefundPolicyPage() {
  return (
    <>
      <PageHero kicker="Refund Policy" title="A clean refund policy page helps reduce pre-purchase anxiety." description="This starter copy is ready for replacement with your actual operational policies." />
      <section className="container-shell pb-14">
        <div className="glass-card rounded-[32px] p-8 text-[var(--muted)]">
          Refund and replacement approvals should be governed by damage, quality issues, and shipment exceptions.
        </div>
      </section>
    </>
  );
}
