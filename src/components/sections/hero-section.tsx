import { ButtonLink } from "@/components/ui/button-link";
import { WhatStrataOSDoesStrip } from "@/components/sections/what-strataos-does-strip";
import { EscalationTrajectoryIntercept } from "@/components/visuals/escalation-trajectory-intercept";
import { siteConfig } from "@/lib/site-config";

export function HeroSection() {
  return (
    <>
      <section className="hero-canvas relative overflow-hidden border-b border-border/35">
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-8 pt-10 md:px-8 md:pb-10 md:pt-14 lg:pt-16">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4 md:mb-5">{siteConfig.tagline}</p>
            <h1 className="max-w-[20ch] text-[2rem] font-semibold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[2.625rem] sm:leading-[1.08] lg:text-[3rem] xl:text-[3.25rem]">
              See which buildings are becoming risky before they turn into expensive
              disputes.
            </h1>
            <p className="section-lead mt-5 max-w-[36rem] md:mt-6">
              StrataOS analyses operational communications across your portfolio and shows
              which buildings need attention, why the risk is building, what action should
              happen next, and what record proves what was done.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
              <ButtonLink href={siteConfig.pilotApplyHref}>{siteConfig.pilotCta}</ButtonLink>
              <ButtonLink href={siteConfig.howItWorksHref} variant="secondary">
                {siteConfig.howItWorksCta}
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="relative border-t border-border/30 bg-elevated">
          <div className="mx-auto w-full max-w-[90rem] px-4 py-8 md:px-8 md:py-10 lg:py-12">
            <EscalationTrajectoryIntercept />
          </div>
        </div>
      </section>
      <WhatStrataOSDoesStrip />
    </>
  );
}
