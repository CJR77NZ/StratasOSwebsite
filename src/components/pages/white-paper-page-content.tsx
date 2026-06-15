import { ContentSection, ItemGrid, SimpleList, StepList } from "@/components/pages/content-blocks";
import { PageHero } from "@/components/pages/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/lib/site-config";

const findings = [
  {
    title: "Communication risk signals recur",
    copy: "Patterns repeat across operational escalation pathways.",
  },
  {
    title: "Escalation signals cluster",
    copy: "Risk appears as groups of unresolved pressure, not single messages.",
  },
  {
    title: "Warning windows appear earlier",
    copy: "Formal disputes are often the endpoint of a longer trajectory.",
  },
];

const researchMethod = [
  "Public decisions.",
  "Communication excerpts.",
  "Signal extraction.",
  "Timeline construction.",
  "Human review.",
  "Reproducible outputs.",
];

const whyItMatters = [
  "Earlier visibility.",
  "Better manager support.",
  "Safer communication handling.",
  "Stronger operational records.",
  "Reduced expensive surprises.",
];

const building = [
  {
    title: "Communication Risk Intelligence",
    copy: "The category StrataOS is establishing for strata portfolios.",
  },
  {
    title: "Portfolio pressure visibility",
    copy: "Building-level attention for principals without manager surveillance.",
  },
  {
    title: "Recommended next actions",
    copy: "Evidence-backed operational steps linked to source context.",
  },
  {
    title: "Manager-reviewed draft replies",
    copy: "Safer communication support with humans in control of every send.",
  },
  {
    title: "Defensible operational records",
    copy: "Timelines that show what was known, recommended, and done.",
  },
  {
    title: "Benchmarkable research base",
    copy: "Anonymised, source-backed findings that can be reviewed and reproduced.",
  },
];

export function WhitePaperPageContent() {
  return (
    <>
      <PageHero
        eyebrow="Research"
        title="The warning signs often appear before the dispute becomes formal."
        subtitle="Our research explores how communication risk signals recur, cluster, and appear before formal escalation."
        primaryCta={{ href: "#findings", label: siteConfig.whitePaperCta }}
        secondaryCta={{ href: siteConfig.pilotApplyHref, label: "Apply for pilot" }}
      />

      <ContentSection
        id="findings"
        eyebrow="Findings"
        title="Three research findings"
        tone="tinted"
      >
        <ItemGrid items={findings} columns={3} />
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
          This research summary is not legal advice and does not claim to predict tribunal
          outcomes. It is designed to support operational visibility, communication risk
          awareness, and category development.
        </p>
      </ContentSection>

      <ContentSection
        eyebrow="Method"
        title="Research method"
        subtitle="Anonymised, source-backed analysis — not legal prediction or outcome certainty."
        tone="default"
      >
        <div className="max-w-xl">
          <StepList steps={researchMethod} />
        </div>
      </ContentSection>

      <ContentSection eyebrow="Implications" title="Why it matters" tone="warm">
        <SimpleList items={whyItMatters} />
      </ContentSection>

      <ContentSection eyebrow="Product direction" title="What StrataOS is building" tone="elevated">
        <ItemGrid items={building} columns={3} />
      </ContentSection>

      <section className="border-t border-border/40 bg-surface-warm py-14 md:py-16">
        <div className="mx-auto max-w-2xl px-6 text-center md:px-8">
          <h2 className="text-[1.625rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink md:text-[2rem]">
            From research to operational visibility
          </h2>
          <p className="section-lead mx-auto mt-4 max-w-lg">
            StrataOS is built around the insight that escalation pressure often appears in
            ordinary communications long before it becomes formal.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="#findings" variant="secondary">
              {siteConfig.whitePaperCta}
            </ButtonLink>
            <ButtonLink href={siteConfig.pilotApplyHref}>Apply for pilot</ButtonLink>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            {siteConfig.whitePaperPdfNote} Contact us when applying for early access to the
            research brief.
          </p>
        </div>
      </section>
    </>
  );
}
