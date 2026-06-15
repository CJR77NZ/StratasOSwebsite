import Link from "next/link";
import { SectionShell } from "@/components/ui/section-shell";

export function ProblemSection() {
  return (
    <SectionShell
      tone="default"
      className="!pt-10 md:!pt-12"
      title="Some buildings become risky long before leadership can see the pattern."
    >
      <div className="max-w-3xl space-y-5">
        <p className="section-lead">
          Operational escalation rarely appears suddenly. It usually builds through
          ordinary communication: repeat complaints, unresolved issues, sharper tone,
          expanding recipient lists, evidence requests, committee conflict, contractor
          friction, and legal escalation language.
        </p>
        <p className="text-sm leading-relaxed text-muted">
          A single message may look routine. Across time, the pattern can tell a
          different story.
        </p>
        <p className="text-sm leading-relaxed text-muted">
          Most systems track work after it has been logged. They do not connect
          communication pressure across buildings, managers, issues, and time into a
          live portfolio risk brief. That is the gap StrataOS is built to close.
        </p>
        <Link
          href="#category"
          className="inline-block text-sm font-medium text-ink underline-offset-4 hover:underline"
        >
          See how the risk brief is built
        </Link>
      </div>
    </SectionShell>
  );
}
