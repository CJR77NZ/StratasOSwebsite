import {
  Checklist,
  ContentSection,
  SimpleList,
} from "@/components/pages/content-blocks";
import { InsightGroundedProse } from "@/components/pages/insight-grounded-prose";
import { PageCtaBand } from "@/components/pages/page-cta-band";
import { PageHero } from "@/components/pages/page-hero";
import { SourceBackedIntelligenceProse } from "@/components/pages/source-backed-intelligence-prose";
import { siteConfig } from "@/lib/site-config";
import { insightGroundedCopy } from "@/lib/insight-grounded-copy";
import { sourceBackedIntelligenceCopy } from "@/lib/source-backed-intelligence-copy";

const trustBoundaries = [
  "StrataOS does not predict legal outcomes.",
  "StrataOS does not automatically send replies.",
  "StrataOS does not score managers.",
  "StrataOS does not replace source records.",
  "StrataOS does not turn dashboards into source truth.",
  "StrataOS does not replace professional judgement.",
];

const humanControl = [
  "Humans send replies.",
  "Humans close issues.",
  "Humans confirm outcomes.",
  "Humans approve operational actions.",
  "Humans remain accountable for decisions.",
];

const defensibleRecord = [
  "What happened.",
  "What was known.",
  "What was recommended.",
  "What was done.",
  "When it was done.",
  "What evidence supports it.",
  "What remains unresolved.",
];

const privacyPosture = [
  "Organisation-isolated.",
  "Source-backed.",
  "Guided setup.",
  "Customer communications are not externally exposed.",
  "Any benchmarking or research use must be anonymised and aggregated.",
  "No public exposure of customer communication content.",
];

export function TrustPageContent() {
  return (
    <>
      <PageHero
        eyebrow="Trust"
        title="Source-backed recommendations. Human-controlled action."
        subtitle="StrataOS helps teams understand why a building needs attention, what action is recommended, and what evidence supports the record — without legal prediction, automatic sending, or manager scoring."
        primaryCta={{ href: siteConfig.pilotApplyHref, label: "Apply for pilot" }}
      />

      <ContentSection
        eyebrow={sourceBackedIntelligenceCopy.eyebrow}
        title={sourceBackedIntelligenceCopy.title}
        tone="tinted"
      >
        <SourceBackedIntelligenceProse />
      </ContentSection>

      <ContentSection
        eyebrow={insightGroundedCopy.eyebrow}
        title={insightGroundedCopy.title}
        tone="default"
      >
        <InsightGroundedProse showClosing={false} />
      </ContentSection>

      <ContentSection eyebrow="Accountability" title="Human control" tone="warm">
        <SimpleList items={humanControl} />
      </ContentSection>

      <ContentSection
        eyebrow="Boundaries"
        title="Trust boundaries"
        subtitle="Stated plainly — what StrataOS will and will not do."
        tone="elevated"
      >
        <SimpleList items={trustBoundaries} />
      </ContentSection>

      <ContentSection
        eyebrow="Record"
        title="Defensible record-building"
        subtitle="StrataOS helps firms preserve the operational record that proves what happened."
        tone="default"
      >
        <SimpleList items={defensibleRecord} />
      </ContentSection>

      <ContentSection eyebrow="Pilot posture" title="Privacy and guided setup" tone="warm">
        <Checklist items={privacyPosture} />
      </ContentSection>

      <PageCtaBand
        title="Apply for pilot"
        subtitle="Test a live portfolio risk brief with guided setup and clear human control."
        ctaLabel="Apply for pilot"
      />
    </>
  );
}
