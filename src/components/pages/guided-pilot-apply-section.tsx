import { GuidedPilotApplicationForm } from "@/components/pages/guided-pilot-application-form";

type GuidedPilotApplySectionProps = {
  id?: string;
};

export function GuidedPilotApplySection({ id = "apply" }: GuidedPilotApplySectionProps) {
  return (
    <section
      id={id}
      className="scroll-mt-[6.75rem] border-t border-border/40 bg-surface-warm py-14 md:scroll-mt-[4.25rem] md:py-16"
    >
      <div className="mx-auto max-w-2xl px-6 md:px-8">
        <header className="max-w-xl">
          <p className="eyebrow mb-3">Apply</p>
          <h2 className="text-[1.625rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink md:text-[2rem]">
            Apply for guided pilot access
          </h2>
          <p className="section-lead mt-4">
            We are inviting selected strata firms into a guided partnership — not a public
            self-serve launch. Submitting interest helps us review fit; it does not guarantee
            pilot acceptance.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Submitting interest does not connect your inbox or share customer communications.
            Guided setup only begins after review and consent.
          </p>
        </header>
        <div className="mt-8 md:mt-10">
          <GuidedPilotApplicationForm />
        </div>
      </div>
    </section>
  );
}
