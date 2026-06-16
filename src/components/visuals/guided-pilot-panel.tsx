import { ButtonLink } from "@/components/ui/button-link";
import { VisualFrameLabel } from "@/components/visual-system";
import { siteConfig } from "@/lib/site-config";

const pilotIncludes = [
  { label: "Assisted setup", detail: "Guided configuration for your firm" },
  { label: "Guided onboarding", detail: "Structured first weeks with our team" },
  { label: "First risk brief review", detail: "Live portfolio risk brief walkthrough" },
  { label: "Structured feedback", detail: "Regular sessions to refine the pilot" },
];

const fitGroups = [
  {
    title: "Portfolio context",
    items: [
      "Multiple buildings under management",
      "Principal interest in buildings needing attention",
      "Recurring complaints or escalation pressure",
    ],
  },
  {
    title: "Pilot readiness",
    items: [
      "Managers under communication load",
      "Want better operational records",
      "Willing to test guided setup and give feedback",
    ],
  },
];

export function GuidedPilotPanel() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--signal-sage)]/25 shadow-premium ring-1 ring-black/[0.03]">
      <div className="flex flex-col xl:grid xl:grid-cols-[1fr_minmax(0,1fr)]">
        <div
          className="relative border-b border-border/60 px-6 py-8 xl:border-b-0 xl:border-r xl:py-9"
          style={{ backgroundColor: "var(--elevated)" }}
        >
          <VisualFrameLabel className="mb-3">Application</VisualFrameLabel>
          <h3 className="text-xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-2xl">
            Selected firms · guided partnership
          </h3>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            We are inviting selected strata firms into a guided pilot. This is not a full
            public self-serve launch.
          </p>
          <p className="mt-3 text-base font-semibold text-signal-olive">
            Guided access only · Not self-serve
          </p>

          <ul className="mt-6 space-y-4">
            {pilotIncludes.map((item) => (
              <li key={item.label}>
                <p className="text-base font-semibold text-ink">{item.label}</p>
                <p className="mt-0.5 text-sm text-muted sm:text-base">{item.detail}</p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={siteConfig.pilotApplyHref}>{siteConfig.pilotCta}</ButtonLink>
            <ButtonLink href={siteConfig.whitePaperHref} variant="secondary">
              {siteConfig.whitePaperSummaryCta}
            </ButtonLink>
          </div>
        </div>

        <div className="bg-elevated/90 px-6 py-8 xl:py-9">
          <h4 className="text-lg font-semibold text-ink">Best-fit firms</h4>
          <p className="mt-2 text-base text-muted">This pilot is best suited to firms that:</p>
          <div className="mt-6 space-y-6">
            {fitGroups.map((group) => (
              <div key={group.title}>
                <p className="text-base font-semibold text-ink">{group.title}</p>
                <ul className="mt-3 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-l-2 border-[var(--signal-sage)]/35 pl-4 text-base leading-relaxed text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
