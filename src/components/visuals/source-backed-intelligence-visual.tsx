import {
  CommunicationFragmentTile,
  DottedTraceLine,
  VisualFrame,
  VisualFrameLabel,
} from "@/components/visual-system";
import { cn } from "@/lib/cn";
import { VISUAL_MIN_LABEL_CLASS } from "@/lib/visual-system/tokens";

const LINKED_OUTPUTS = [
  "Risk signals",
  "Recommended next action",
  "Manager-reviewed draft reply",
  "Issue record",
] as const;

/**
 * Source → insight traceability — dashed links, not a black-box scorecard.
 */
export function SourceBackedIntelligenceVisual() {
  return (
    <VisualFrame
      labelCount={5}
      title="Risk signals, recommended next actions, draft replies, and issue records linked back to source communications"
      className="panel overflow-hidden p-5 sm:p-6"
    >
      <VisualFrameLabel className="mb-4">Source-backed linkage</VisualFrameLabel>

      <div className="flex gap-4 sm:gap-5">
        <div className="flex shrink-0 flex-col items-center gap-3">
          <div className="rounded-xl border border-border/55 bg-surface-warm/50 p-3">
            <CommunicationFragmentTile signal size="md" className="h-10 w-16" />
          </div>
          <p className={cn("max-w-[6rem] text-center font-medium text-muted", VISUAL_MIN_LABEL_CLASS)}>
            Source-backed communication context
          </p>
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 py-1">
          {LINKED_OUTPUTS.map((label, index) => (
            <div key={label} className="flex items-center gap-2.5">
              <DottedTraceLine orientation="horizontal" length={28} className="shrink-0" />
              <span
                className={cn(
                  "rounded-lg border px-3 py-2 font-medium text-ink-soft",
                  VISUAL_MIN_LABEL_CLASS,
                  index === 0
                    ? "border-[var(--signal-terracotta)]/28 bg-[var(--signal-terracotta-tint)]"
                    : "border-[var(--signal-sage)]/30 bg-[var(--signal-sage-field)]/50",
                )}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </VisualFrame>
  );
}
