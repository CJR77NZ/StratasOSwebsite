import { SectionShell } from "@/components/ui/section-shell";
import { PortfolioVisibilityPanel } from "@/components/visuals/portfolio-visibility-panel";

const points = [
  {
    title: "Buildings needing attention",
    copy: "See which buildings are showing signs of unresolved communication pressure.",
  },
  {
    title: "Why risk is building",
    copy: "Understand the communication evidence behind building attention.",
  },
  {
    title: "Earlier intervention",
    copy: "Identify where leadership support may be needed before the issue hardens.",
  },
  {
    title: "Defensible issue record",
    copy: "Keep communications, recommended actions, and replies linked in one record.",
  },
];

export function PrincipalVisibilitySection() {
  return (
    <SectionShell
      tone="warm"
      className="!pt-10 md:!pt-12"
      eyebrow="For principals"
      title="See which buildings need attention across the portfolio."
      subtitle="Principals are responsible for portfolio risk, but escalation is often distributed across buildings, managers, inboxes, issues, and time. StrataOS delivers a live portfolio risk brief — which buildings need attention, why pressure is building, and what recommended next actions may help before matters become formal disputes."
      headerClassName="max-w-2xl"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-12">
        <ul className="space-y-8 lg:pt-2">
          {points.map((point) => (
            <li key={point.title} className="border-l border-border pl-5">
              <h3 className="text-[0.9375rem] font-semibold tracking-tight text-ink">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{point.copy}</p>
            </li>
          ))}
        </ul>
        <PortfolioVisibilityPanel />
      </div>
    </SectionShell>
  );
}
