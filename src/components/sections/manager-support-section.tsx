import { SectionShell } from "@/components/ui/section-shell";

const points = [
  {
    title: "What matters first",
    copy: "Surface unresolved pressure and recommended next actions.",
  },
  {
    title: "Why it matters",
    copy: "Show the communication evidence behind the risk.",
  },
  {
    title: "What to do next",
    copy: "Recommend operational next steps that reduce ambiguity.",
  },
  {
    title: "What record remains",
    copy: "Preserve the issue timeline and linked communication history.",
  },
];

export function ManagerSupportSection() {
  return (
    <SectionShell
      tone="default"
      eyebrow="Manager support"
      title="Recommended next actions with source-backed context."
      subtitle="Strata managers operate under heavy communication load. StrataOS surfaces what matters first, why it matters, recommended next actions, and manager-reviewed draft replies — while keeping responses and records linked. Principals see where support may help; managers stay in control of what gets sent."
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {points.map((point) => (
          <li key={point.title} className="panel-inset p-5 md:p-6">
            <h3 className="text-[0.9375rem] font-semibold tracking-tight text-ink">
              {point.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{point.copy}</p>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
