import { SectionShell } from "@/components/ui/section-shell";
import { GuidedPilotPanel } from "@/components/visuals/guided-pilot-panel";

export function PilotSection() {
  return (
    <SectionShell
      id="pilot"
      tone="elevated"
      className="pilot-band !pb-12 md:!pb-14"
      eyebrow="Guided pilot"
      title="Join the guided StrataOS pilot."
      subtitle="The pilot is designed for principals who want a live portfolio risk brief — which buildings need attention, recommended next actions, draft replies, and defensible issue records."
      headerClassName="max-w-2xl"
    >
      <GuidedPilotPanel />
    </SectionShell>
  );
}
