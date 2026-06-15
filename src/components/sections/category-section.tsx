import { SectionShell } from "@/components/ui/section-shell";
import { CommunicationRiskIntelligenceLayer } from "@/components/visuals/communication-risk-intelligence-layer";

export function CategorySection() {
  return (
    <SectionShell
      id="category"
      tone="tinted"
      className="category-band !pb-10 md:!pb-12"
      eyebrow="Communication Risk Intelligence"
      title="The risk brief is built from everyday communications."
      subtitle="StrataOS identifies risk signals across communications, links them to buildings and issues, and turns them into recommended next actions, draft replies, and a clearer operating record."
      headerClassName="max-w-2xl"
    >
      <div className="space-y-8">
        <CommunicationRiskIntelligenceLayer />

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-10">
          <div className="max-w-xl space-y-5">
            <p className="section-lead">
              Communication Risk Intelligence names the discipline behind the product:
              reading escalation signals in everyday operational communications before
              they harden into disputes.
            </p>
            <p className="text-sm leading-relaxed text-muted">
              Those signals sit across emails, issue updates, complaints, committee
              messages, contractor communications, and manager workflows.
            </p>
            <p className="text-sm leading-relaxed text-muted">
              StrataOS turns them into building attention, recommended next actions,
              manager-reviewed draft replies, and defensible issue records.
            </p>
          </div>

          <blockquote className="relative rounded-2xl border border-[var(--signal-sage)]/25 border-l-4 border-l-[var(--signal-sage)] bg-[var(--signal-sage-field)] p-7 shadow-soft md:p-8 lg:mt-2">
            <p className="relative text-[1.375rem] font-semibold leading-[1.4] tracking-[-0.015em] text-ink md:text-[1.625rem]">
              &ldquo;The evidence is often already there. The pattern is what firms
              struggle to see.&rdquo;
            </p>
          </blockquote>
        </div>
      </div>
    </SectionShell>
  );
}
