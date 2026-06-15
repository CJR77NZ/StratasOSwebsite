import {
  ContentSection,
  DetailedStepList,
  ItemGrid,
  SimpleList,
} from "@/components/pages/content-blocks";
import { PageCtaBand } from "@/components/pages/page-cta-band";
import { PageHero } from "@/components/pages/page-hero";
import { SourceBackedIntelligenceProse } from "@/components/pages/source-backed-intelligence-prose";
import { siteConfig } from "@/lib/site-config";
import { sourceBackedIntelligenceCopy } from "@/lib/source-backed-intelligence-copy";

const whatYouGet = [
  {
    title: "Portfolio risk brief",
    copy: "See which buildings are carrying unresolved communication pressure.",
  },
  {
    title: "Building attention view",
    copy: "Understand why a building needs attention, with source-backed communication context.",
  },
  {
    title: "Recommended next actions",
    copy: "See the safest operational next step before issues drift or escalate.",
  },
  {
    title: "Manager-reviewed draft replies",
    copy: "Prepare clearer responses that managers review, edit, and send.",
  },
  {
    title: "Defensible issue record",
    copy: "Preserve what happened, what was known, what was done, and what remains unresolved.",
  },
];

const builtFrom = [
  {
    title: "Communications",
    copy: "Operational correspondence already moving through the firm.",
  },
  {
    title: "Risk signals",
    copy: "Repeat complaints, tone hardening, and other escalation signs in context.",
  },
  {
    title: "Issues",
    copy: "Operational matters linked to communication history over time.",
  },
  {
    title: "Buildings",
    copy: "Portfolio-level view of where pressure is building.",
  },
  {
    title: "Actions",
    copy: "Human decisions, updates, and responses as they happen.",
  },
  {
    title: "Records",
    copy: "Timelines showing what was known and what was done.",
  },
];

const actOn = [
  {
    title: "Portfolio risk brief",
    copy: "Which buildings need attention across the portfolio — not manager ranking.",
  },
  {
    title: "Building attention",
    copy: "Why a building is becoming risky, with linked communication context.",
  },
  {
    title: "Recommended next action",
    copy: "The safest operational step before escalation hardens.",
  },
  {
    title: "Manager-reviewed draft reply",
    copy: "A clearer response draft for human review — never sent automatically.",
  },
  {
    title: "Communication response",
    copy: "Replies linked to source context and the issue record.",
  },
  {
    title: "Defensible issue timeline",
    copy: "What happened, what was recommended, and what was done.",
  },
];

const howItWorks = [
  {
    title: "Communications are connected.",
    copy: "Operational communications become the source record.",
  },
  {
    title: "Risk signals are identified.",
    copy: "StrataOS detects repeat complaints, tone hardening, unresolved issue pressure, documentation gaps, and other escalation signals.",
  },
  {
    title: "Issue pressure is interpreted.",
    copy: "Signals are connected across time to reveal patterns, trajectories, and buildings needing attention.",
  },
  {
    title: "StrataOS recommends the next action.",
    copy: "The system suggests the safest operational next step, such as updating the committee, creating a task, checking missing records, booking maintenance, or reviewing escalation pressure.",
  },
  {
    title: "Managers draft safer responses.",
    copy: "StrataOS helps prepare context-aware communication responses, while humans review and send.",
  },
  {
    title: "Actions become part of the record.",
    copy: "Replies, actions, updates, and outcomes are preserved in a defensible operational timeline.",
  },
];

const humanControlled = [
  "No legal prediction",
  "No automatic sending",
  "No manager scoring",
  "No replacement of your PMS",
];

export function ProductPageContent() {
  return (
    <>
      <PageHero
        eyebrow="Product"
        title="A live risk brief for your strata portfolio."
        subtitle="StrataOS turns everyday strata communications into building-level attention, recommended next actions, manager-reviewed draft replies, and defensible issue records."
        primaryCta={{ href: siteConfig.pilotApplyHref, label: "Apply for pilot" }}
        secondaryCta={{ href: siteConfig.whitePaperHref, label: siteConfig.whitePaperCta }}
      />

      <ContentSection eyebrow="Product" title="What you get" tone="tinted">
        <ItemGrid items={whatYouGet} columns={3} />
      </ContentSection>

      <ContentSection
        eyebrow="Inputs"
        title="What the risk brief is built from"
        subtitle="The brief is grounded in the communications, issues, actions, and records already moving through the firm."
        tone="default"
      >
        <ItemGrid items={builtFrom} columns={3} />
      </ContentSection>

      <ContentSection
        eyebrow="Outputs"
        title="What the team can act on"
        subtitle="StrataOS turns communication pressure into clear operating decisions."
        tone="warm"
      >
        <ItemGrid items={actOn} columns={3} />
      </ContentSection>

      <ContentSection
        id="how-it-works"
        eyebrow="Process"
        title="How it works"
        tone="elevated"
      >
        <div className="max-w-2xl">
          <DetailedStepList steps={howItWorks} />
        </div>
      </ContentSection>

      <ContentSection
        eyebrow={sourceBackedIntelligenceCopy.eyebrow}
        title={sourceBackedIntelligenceCopy.title}
        tone="default"
      >
        <SourceBackedIntelligenceProse />
      </ContentSection>

      <ContentSection
        eyebrow="Boundaries"
        title="Human-controlled by design"
        subtitle="StrataOS recommends and drafts. Humans decide, approve, and send."
        tone="tinted"
      >
        <SimpleList items={humanControlled} />
        <p className="mt-5 text-sm leading-relaxed text-muted">
          Full trust boundaries are on the{" "}
          <a
            href={siteConfig.trustHref}
            className="font-medium text-ink underline-offset-4 hover:underline"
          >
            Trust page
          </a>
          .
        </p>
      </ContentSection>

      <PageCtaBand
        title="Apply for guided pilot access"
        subtitle="Test a live portfolio risk brief on your strata communications with guided setup and founder-led support."
      />
    </>
  );
}
