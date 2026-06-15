import { ButtonLink } from "@/components/ui/button-link";
import { cn } from "@/lib/cn";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  className?: string;
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "border-b border-border/35 bg-elevated pt-12 pb-14 md:pt-16 md:pb-16",
        className,
      )}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
          <h1 className="text-[2rem] font-semibold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[2.625rem] sm:leading-[1.08] lg:text-[3rem]">
            {title}
          </h1>
          <p className="section-lead mt-5 max-w-[36rem] md:mt-6">{subtitle}</p>
          {primaryCta || secondaryCta ? (
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
              {primaryCta ? (
                <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
              ) : null}
              {secondaryCta ? (
                <ButtonLink href={secondaryCta.href} variant="secondary">
                  {secondaryCta.label}
                </ButtonLink>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
