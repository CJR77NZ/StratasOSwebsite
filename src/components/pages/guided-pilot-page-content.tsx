import {
  Checklist,
  ContentSection,
  SimpleList,
} from "@/components/pages/content-blocks";
import { GuidedPilotApplySection } from "@/components/pages/guided-pilot-apply-section";
import { PageHero } from "@/components/pages/page-hero";

const whoItIsFor = [
  "Principals responsible for multiple buildings.",
  "Firms seeing recurring complaints.",
  "Managers under heavy communication load.",
  "Teams wanting clearer operational records.",
];

const pilotIncludes = [
  "Setup support.",
  "Building confirmation.",
  "Manager coverage review.",
  "First sync.",
  "First portfolio risk brief.",
  "Weekly review sessions.",
];

const youWillLearn = [
  "Which buildings carry pressure.",
  "Which issue types recur.",
  "Where managers need support.",
  "What records are missing.",
  "What actions reduce ambiguity.",
  "Where recommended next actions and draft replies help managers respond more safely.",
];

const doesNotRequire = [
  "No full operational migration.",
  "No automatic sending.",
  "No manager performance scoring.",
  "No legal prediction.",
  "No replacement of existing operating systems.",
];

const fitChecklist = [
  "Multiple buildings under management.",
  "Principal interest in seeing which buildings need attention.",
  "Managers under communication pressure.",
  "Willingness to test guided setup and provide feedback.",
  "Interest in better operational records and safer communication handling.",
];

export function GuidedPilotPageContent() {
  return (
    <>
      <PageHero
        eyebrow="Guided pilot"
        title="Test a live portfolio risk brief on your own strata communications."
        subtitle="Selected firms can see which buildings need attention, review recommended next actions and draft replies, and assess whether StrataOS helps build clearer operational records."
        primaryCta={{ href: "#apply", label: "Apply for pilot access" }}
      />

      <ContentSection eyebrow="Fit" title="Who it is for" tone="default">
        <SimpleList items={whoItIsFor} />
      </ContentSection>

      <ContentSection eyebrow="Included" title="What the pilot includes" tone="tinted">
        <SimpleList items={pilotIncludes} />
      </ContentSection>

      <ContentSection eyebrow="Outcomes" title="What you will learn" tone="elevated">
        <SimpleList items={youWillLearn} />
      </ContentSection>

      <ContentSection
        eyebrow="Low friction"
        title="What it does not require"
        subtitle="The pilot is designed to prove value without forcing operational migration or risky automation."
        tone="warm"
      >
        <SimpleList items={doesNotRequire} />
      </ContentSection>

      <ContentSection
        eyebrow="Checklist"
        title="Pilot fit checklist"
        subtitle="This pilot is best suited to firms that:"
        tone="default"
      >
        <div className="panel-inset max-w-xl p-6 md:p-7">
          <Checklist items={fitChecklist} />
        </div>
      </ContentSection>

      <GuidedPilotApplySection />
    </>
  );
}
