import { SectionShell } from "@/components/ui/section-shell";
import { DefensibleTimeline } from "@/components/visuals/defensible-timeline";

export function DefensibleRecordSection() {
  return (
    <SectionShell
      tone="dark"
      className="!pt-12 md:!pt-14"
      eyebrow="Defensible operations"
      title="Defensible issue records link communications to action."
      headerClassName="max-w-2xl"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-10">
        <div className="max-w-xl space-y-5">
          <p className="section-lead-on-dark">
            When an issue escalates, the question is rarely just whether the firm saw
            the problem. The harder questions are: What was known? What was done? Who
            acted? When did it happen? What evidence supports the timeline?
          </p>
          <p className="text-sm leading-relaxed text-on-dark-soft">
            StrataOS helps firms preserve the operational record behind escalating
            matters by linking communications, issues, actions, replies, updates, and
            outcomes.
          </p>
          <p className="text-sm font-medium leading-relaxed text-on-dark">
            StrataOS does not just detect risk. It helps firms build the operational
            record that proves what happened.
          </p>
        </div>
        <DefensibleTimeline tone="dark" />
      </div>
    </SectionShell>
  );
}
