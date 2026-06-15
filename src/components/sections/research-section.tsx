import { SectionShell } from "@/components/ui/section-shell";
import { ResearchProofPanel } from "@/components/visuals/research-proof-panel";

export function ResearchSection() {
  return (
    <SectionShell
      id="research"
      tone="tinted"
      eyebrow="Research"
      title="The warning signs often appear before the dispute becomes formal."
      headerClassName="max-w-2xl"
    >
      <ResearchProofPanel />
    </SectionShell>
  );
}
