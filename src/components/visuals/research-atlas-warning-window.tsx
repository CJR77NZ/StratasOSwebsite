/**
 * Research Atlas / Warning Window — white paper thesis visual.
 *
 * Wired in ResearchProofPanel (homepage #research). Reusable for LinkedIn,
 * white paper embeds, and pilot collateral via @/components/visual-system primitives.
 *
 * Desktop: 6 annotation labels (max). Mobile: 3 simplified stages via MobileStackedVisual.
 */
import {
  CommunicationFragmentTile,
  DottedTraceLine,
  MobileStackStage,
  MobileStackedVisual,
  ResearchSignalMark,
  SignalDot,
  VisualFrame,
  VisualFrameLabel,
} from "@/components/visual-system";
import { cn } from "@/lib/cn";
import {
  TRAJECTORY_RAIL_HORIZONTAL,
  VISUAL_MIN_LABEL_CLASS,
  visualPhaseColors,
} from "@/lib/visual-system/tokens";

/** Percent positions (0–100) along the anonymised timeline */
type AtlasRow = {
  id: string;
  signals: number[];
  /** Marks a recurrence pattern (same approximate slot as another row) */
  recurrent?: boolean;
  /** Tight grouping of marks */
  cluster?: boolean;
};

const ROWS: AtlasRow[] = [
  { id: "a", signals: [14, 38, 52], recurrent: true },
  { id: "b", signals: [58, 61, 64, 67], cluster: true },
  { id: "c", signals: [16, 40], recurrent: true },
  { id: "d", signals: [28, 74, 76, 78], cluster: true },
  { id: "e", signals: [10, 32, 48] },
];

/** Warning window band — before formal endpoint, not a prediction */
const WARNING_WINDOW = { start: 68, end: 84 };
const ENDPOINT_POSITION = 91;

const LABELS = {
  researchSample: "Research sample",
  sourceExcerpts: "Source-backed excerpts",
  recurrent: "Recurrent signals",
  cluster: "Signal cluster",
  warningWindow: "Warning window",
  endpoint: "Formal endpoint",
} as const;

function RowTrack({
  row,
  showClusterLabel,
  showRecurrentLabel,
}: {
  row: AtlasRow;
  showClusterLabel?: boolean;
  showRecurrentLabel?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      <CommunicationFragmentTile size="sm" signal={row.signals.length > 0} className="shrink-0" />
      <div className="relative min-h-9 flex-1 border-b border-border/55">
        {row.signals.map((position, index) => (
          <span
            key={`${row.id}-${position}-${index}`}
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${position}%` }}
          >
            <SignalDot
              tone={row.cluster ? "cluster" : "extracted"}
              emphasized={row.cluster || row.recurrent}
              size="sm"
            />
          </span>
        ))}
        {showRecurrentLabel ? (
          <span
            className={cn(
              "pointer-events-none absolute -top-0.5 left-[12%] -translate-y-full font-medium text-muted",
              VISUAL_MIN_LABEL_CLASS,
            )}
          >
            {LABELS.recurrent}
          </span>
        ) : null}
        {showClusterLabel ? (
          <span
            className={cn(
              "pointer-events-none absolute -top-0.5 left-[58%] -translate-y-full font-medium text-muted",
              VISUAL_MIN_LABEL_CLASS,
            )}
          >
            {LABELS.cluster}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function DesktopAtlas() {
  const destination = visualPhaseColors.destination;

  return (
    <div className="relative hidden md:block">
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <VisualFrameLabel>{LABELS.researchSample}</VisualFrameLabel>
        <p className={cn("font-medium text-muted", VISUAL_MIN_LABEL_CLASS)}>
          {LABELS.sourceExcerpts}
        </p>
      </div>

      <div className="relative rounded-xl border border-border/55 bg-surface/80 px-4 py-5 sm:px-5 sm:py-6">
        {/* Warning window band */}
        <div
          className="pointer-events-none absolute bottom-10 top-3 rounded-md border border-dashed"
          style={{
            left: `${WARNING_WINDOW.start}%`,
            width: `${WARNING_WINDOW.end - WARNING_WINDOW.start}%`,
            backgroundColor: destination.field,
            borderColor: destination.border,
          }}
          aria-hidden="true"
        />
        <p
          className={cn(
            "pointer-events-none absolute top-4 font-semibold",
            VISUAL_MIN_LABEL_CLASS,
          )}
          style={{
            left: `${WARNING_WINDOW.start + 2}%`,
            color: destination.ink,
          }}
        >
          {LABELS.warningWindow}
        </p>

        {/* Formal endpoint */}
        <div
          className="pointer-events-none absolute bottom-3 top-3 w-px bg-border/80"
          style={{ left: `${ENDPOINT_POSITION}%` }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-1 flex flex-col items-center gap-1"
          style={{ left: `${ENDPOINT_POSITION}%`, transform: "translateX(-50%)" }}
        >
          <span
            className="h-2.5 w-2.5 rounded-full border-2 border-elevated"
            style={{ backgroundColor: destination.accent }}
            aria-hidden="true"
          />
          <span className={cn("whitespace-nowrap font-medium text-muted", VISUAL_MIN_LABEL_CLASS)}>
            {LABELS.endpoint}
          </span>
        </div>

        <div className="relative space-y-3.5 sm:space-y-4">
          {ROWS.map((row, index) => (
            <RowTrack
              key={row.id}
              row={row}
              showRecurrentLabel={index === 0}
              showClusterLabel={index === 1}
            />
          ))}
        </div>

        <div className="relative mt-5 pt-2">
          <div
            className={cn("h-0.5 w-full rounded-full opacity-35", TRAJECTORY_RAIL_HORIZONTAL)}
            aria-hidden="true"
          />
          <DottedTraceLine
            orientation="horizontal"
            length={48}
            className="absolute right-[6%] top-1/2 -translate-y-1/2 opacity-60"
          />
        </div>
      </div>

      <p className={cn("mt-3 leading-relaxed text-muted", VISUAL_MIN_LABEL_CLASS)}>
        Anonymised operational samples — patterns from source-backed excerpts, not legal
        prediction or outcome certainty.
      </p>
    </div>
  );
}

function MobileRecurrenceStage() {
  return (
    <div className="space-y-3">
      <ResearchSignalMark
        step={1}
        label="Signals recur"
        accent="var(--signal-terracotta)"
      />
      <div className="rounded-xl border border-border/55 bg-surface/80 p-4">
        <RowTrack row={ROWS[0]} />
        <div className="mt-3 border-t border-dashed border-border/50 pt-3">
          <RowTrack row={ROWS[2]} />
        </div>
        <p className={cn("mt-3 text-muted", VISUAL_MIN_LABEL_CLASS)}>
          {LABELS.recurrent} across source-backed excerpts
        </p>
      </div>
    </div>
  );
}

function MobileClusterStage() {
  return (
    <div className="space-y-3">
      <ResearchSignalMark
        step={2}
        label="Signals cluster"
        accent="var(--signal-amber)"
      />
      <div className="rounded-xl border border-border/55 bg-surface/80 p-4">
        <RowTrack row={ROWS[1]} showClusterLabel />
        <p className={cn("mt-3 text-muted", VISUAL_MIN_LABEL_CLASS)}>
          {LABELS.cluster} — grouped friction, not a single message
        </p>
      </div>
    </div>
  );
}

function MobileWarningStage() {
  const destination = visualPhaseColors.destination;

  return (
    <div className="space-y-3">
      <ResearchSignalMark
        step={3}
        label="Warning window appears"
        accent="var(--signal-sage)"
      />
      <div
        className="relative overflow-hidden rounded-xl border p-4"
        style={{
          backgroundColor: destination.field,
          borderColor: destination.border,
        }}
      >
        <p
          className={cn("mb-3 font-semibold", VISUAL_MIN_LABEL_CLASS)}
          style={{ color: destination.ink }}
        >
          {LABELS.warningWindow}
        </p>
        <RowTrack row={ROWS[3]} />
        <div className="mt-4 flex items-center gap-2 border-t border-dashed border-border/45 pt-3">
          <DottedTraceLine orientation="horizontal" length={32} />
          <span className={cn("font-medium text-muted", VISUAL_MIN_LABEL_CLASS)}>
            {LABELS.endpoint}
          </span>
          <span
            className="ml-auto h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: destination.accent }}
            aria-hidden="true"
          />
        </div>
        <p className={cn("mt-3 text-muted", VISUAL_MIN_LABEL_CLASS)}>
          Structured insight before formal escalation — not legal prediction
        </p>
      </div>
    </div>
  );
}

function MobileAtlas() {
  return (
    <MobileStackedVisual visibleClassName="md:hidden" className="space-y-6">
      <MobileStackStage dotTone="friction">
        <MobileRecurrenceStage />
      </MobileStackStage>
      <MobileStackStage dotTone="interpret">
        <MobileClusterStage />
      </MobileStackStage>
      <MobileStackStage dotTone="destination">
        <MobileWarningStage />
      </MobileStackStage>
    </MobileStackedVisual>
  );
}

export function ResearchAtlasWarningWindow() {
  return (
    <VisualFrame
      labelCount={6}
      stackOnMobile
      title="Research atlas showing recurrent communication signals, signal clusters, and a warning window before formal endpoint across anonymised samples"
      className="relative"
    >
      <DesktopAtlas />
      <MobileAtlas />
    </VisualFrame>
  );
}
