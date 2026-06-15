import { SectionShell } from "@/components/ui/section-shell";
import { TrustBoundariesGrid } from "@/components/visuals/trust-boundaries-grid";

export function TrustSection() {
  return (
    <SectionShell
      id="trust"
      tone="warm"
      className="!pt-12 md:!pt-14"
      eyebrow="Trust by design"
      title="Source-backed recommendations. Human-controlled action."
      subtitle="StrataOS links risk signals and recommended next actions back to source communications. Managers review draft replies and decide what gets sent. Every action leaves a defensible issue record."
      headerClassName="max-w-2xl"
    >
      <TrustBoundariesGrid />
    </SectionShell>
  );
}
