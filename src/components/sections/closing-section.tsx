import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/lib/site-config";

export function ClosingSection() {
  return (
    <section className="border-t border-border/40 bg-surface-warm pt-12 pb-16 md:pt-14 md:pb-20">
      <div className="mx-auto max-w-2xl px-6 text-center md:px-8">
        <h2 className="text-[1.875rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink md:text-[2.375rem]">
          The warning signs are already there.
        </h2>
        <p className="section-lead mx-auto mt-6 max-w-xl">
          Strata firms already hold the evidence inside ordinary operational
          communications. StrataOS turns them into a live portfolio risk brief —
          risky buildings, why they need attention, recommended next actions, draft
          replies, and defensible issue records.
        </p>
        <div className="mt-9 flex justify-center">
          <ButtonLink href={siteConfig.pilotApplyHref}>{siteConfig.pilotCta}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
