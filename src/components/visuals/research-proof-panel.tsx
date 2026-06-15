import { ButtonLink } from "@/components/ui/button-link";
import { ResearchAtlasWarningWindow } from "@/components/visuals/research-atlas-warning-window";
import { siteConfig } from "@/lib/site-config";

const findings = [
  {
    title: "Communication risk signals recur",
    copy: "Patterns repeat across operational escalation pathways.",
    accent: "var(--signal-terracotta)",
  },
  {
    title: "Escalation signals cluster",
    copy: "Risk appears as groups of unresolved pressure, not single messages.",
    accent: "var(--signal-amber)",
  },
  {
    title: "Warning windows appear earlier",
    copy: "Formal disputes are often the endpoint of a longer trajectory.",
    accent: "var(--signal-sage)",
  },
];

function WhitePaperPreviewCard() {
  return (
    <div className="panel relative overflow-hidden shadow-float">
      <div className="relative px-6 py-7 sm:px-8 sm:py-8">
        <h3 className="text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">
          Communication Risk Signals
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Anonymised research atlas — signals recur, cluster, and form a warning window before
          formal escalation.
        </p>
        <div className="mt-6">
          <ResearchAtlasWarningWindow />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Research atlas — signals recur, cluster, and form a warning window before formal
          escalation. StrataOS is built around that insight.
        </p>
      </div>
    </div>
  );
}

export function ResearchProofPanel() {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-10">
      <div className="space-y-5 lg:sticky lg:top-24 xl:top-[5.5rem]">
        <WhitePaperPreviewCard />
        <div className="space-y-4">
          <ButtonLink href={siteConfig.whitePaperHref} variant="secondary">
            {siteConfig.whitePaperSummaryCta}
          </ButtonLink>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            This research summary is not legal advice and does not claim to predict tribunal
            outcomes. {siteConfig.whitePaperPdfNote}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <p className="section-lead max-w-xl">
          Our research explores how communication risk signals recur, cluster, and appear
          before formal escalation. StrataOS is built around that insight.
        </p>
        {findings.map((finding) => (
          <article
            key={finding.title}
            className="rounded-xl border border-border/60 bg-elevated/90 p-5 shadow-soft sm:p-6"
            style={{
              borderLeftWidth: "3px",
              borderLeftColor: `color-mix(in srgb, ${finding.accent} 45%, var(--border))`,
            }}
          >
            <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
              {finding.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              {finding.copy}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
