import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/lib/site-config";

type PageCtaBandProps = {
  id?: string;
  title?: string;
  subtitle?: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export function PageCtaBand({
  id,
  title = "Ready to test a live portfolio risk brief?",
  subtitle = "Apply for guided pilot access to see which buildings need attention on your own strata communications.",
  ctaHref = siteConfig.pilotApplyHref,
  ctaLabel = siteConfig.pilotCta,
}: PageCtaBandProps) {
  return (
    <section
      id={id}
      className="scroll-mt-[6.75rem] border-t border-border/40 bg-surface-warm py-14 md:scroll-mt-[4.25rem] md:py-16"
    >
      <div className="mx-auto max-w-2xl px-6 text-center md:px-8">
        <h2 className="text-[1.625rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink md:text-[2rem]">
          {title}
        </h2>
        <p className="section-lead mx-auto mt-4 max-w-lg">{subtitle}</p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href={ctaHref}>{ctaLabel}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
