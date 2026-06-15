import { SourceBackedIntelligenceProse } from "@/components/pages/source-backed-intelligence-prose";
import { SectionShell } from "@/components/ui/section-shell";
import { SourceBackedIntelligenceVisual } from "@/components/visuals/source-backed-intelligence-visual";
import { sourceBackedIntelligenceCopy } from "@/lib/source-backed-intelligence-copy";

export function SourceBackedIntelligenceSection() {
  const { eyebrow, title } = sourceBackedIntelligenceCopy;

  return (
    <SectionShell
      tone="tinted"
      className="!pt-10 md:!pt-12"
      eyebrow={eyebrow}
      title={title}
      headerClassName="max-w-2xl"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-start lg:gap-10">
        <SourceBackedIntelligenceProse maxWidth="xl" />
        <SourceBackedIntelligenceVisual />
      </div>
    </SectionShell>
  );
}
