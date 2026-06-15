import { cn } from "@/lib/cn";
import { TrajectoryPath, VisualSvgRoot } from "@/lib/visual-system/svg-helpers";
import { VISUAL_MIN_LABEL_CLASS } from "@/lib/visual-system/tokens";

type DottedTraceLineProps = {
  orientation?: "horizontal" | "vertical";
  isDark?: boolean;
  length?: number;
  className?: string;
};

/**
 * Minimal dashed traceability line — links events to source or human action.
 * Prefer over solid connectors when showing evidence linkage.
 */
export function DottedTraceLine({
  orientation = "vertical",
  isDark = false,
  length = 16,
  className,
}: DottedTraceLineProps) {
  const isHorizontal = orientation === "horizontal";
  const stroke = isDark ? "rgb(255 255 255 / 0.32)" : "var(--border)";

  if (isHorizontal) {
    return (
      <svg
        width={length === 16 ? 24 : length}
        height="2"
        viewBox={`0 0 ${length === 16 ? 24 : length} 2`}
        className={cn("shrink-0", className)}
        aria-hidden="true"
      >
        <line
          x1="0"
          y1="1"
          x2={length === 16 ? 24 : length}
          y2="1"
          stroke={stroke}
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
      </svg>
    );
  }

  return (
    <svg
      width="2"
      height={length}
      viewBox={`0 0 2 ${length}`}
      className={cn("mx-auto shrink-0", className)}
      aria-hidden="true"
    >
      <line
        x1="1"
        y1="0"
        x2="1"
        y2={length}
        stroke={stroke}
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
    </svg>
  );
}

type EvidenceLinkProps = {
  /** Short optional caption — e.g. "Source linked" */
  caption?: string;
  orientation?: "horizontal" | "vertical";
  className?: string;
  idPrefix?: string;
};

/**
 * Dashed link between source material and structured context — not a chain or clip icon.
 */
export function EvidenceLink({
  caption,
  orientation = "horizontal",
  className,
  idPrefix = "vs-evidence",
}: EvidenceLinkProps) {
  const isHorizontal = orientation === "horizontal";

  return (
    <figure className={cn("flex flex-col items-center gap-2", VISUAL_MIN_LABEL_CLASS, className)}>
      <VisualSvgRoot
        idPrefix={idPrefix}
        viewBox={isHorizontal ? "0 0 80 20" : "0 0 20 80"}
        className={cn(isHorizontal ? "h-5 w-full max-w-[5rem]" : "h-full max-h-[5rem] w-5")}
        preserveAspectRatio="none"
      >
        <TrajectoryPath
          idPrefix={idPrefix}
          d={
            isHorizontal
              ? "M4 10 H36 M44 10 H72"
              : "M10 4 V36 M10 44 V72"
          }
          dashed
          strokeWidth={1.5}
        />
        <circle cx={isHorizontal ? 40 : 10} cy={isHorizontal ? 10 : 40} r="3" fill="var(--signal-amber)" opacity="0.5" />
      </VisualSvgRoot>
      {caption ? (
        <figcaption className="text-center font-medium text-muted">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

type EvidenceLinkBridgeProps = {
  fromLabel: string;
  toLabel: string;
  className?: string;
};

/** Two labelled anchors with a dashed bridge — max 2 labels */
export function EvidenceLinkBridge({ fromLabel, toLabel, className }: EvidenceLinkBridgeProps) {
  return (
    <div
      className={cn(
        "vs-stack-on-mobile flex items-center gap-3 max-md:flex-col max-md:items-stretch",
        VISUAL_MIN_LABEL_CLASS,
        className,
      )}
    >
      <span className="rounded-lg border border-[var(--signal-terracotta)]/25 bg-[var(--signal-terracotta-field)] px-3 py-2 font-medium text-ink-soft">
        {fromLabel}
      </span>
      <EvidenceLink className="max-md:w-full shrink-0" />
      <span className="rounded-lg border border-border/60 bg-surface px-3 py-2 font-medium text-ink-soft">
        {toLabel}
      </span>
    </div>
  );
}

type EvidenceTickRailProps = {
  className?: string;
  tickCount?: number;
};

/** Horizontal dashed ticks beside a vertical spectrum rail — layer-stack traceability */
export function EvidenceTickRail({ className, tickCount = 4 }: EvidenceTickRailProps) {
  const spacing = 100 / (tickCount + 1);

  return (
    <svg
      className={cn("h-full w-3 shrink-0", className)}
      viewBox="0 0 12 120"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {Array.from({ length: tickCount }, (_, i) => {
        const y = spacing * (i + 1);
        return (
          <line
            key={i}
            x1="0"
            y1={y}
            x2="8"
            y2={y}
            stroke="var(--border)"
            strokeWidth="1"
            strokeDasharray="2 3"
            opacity="0.8"
          />
        );
      })}
    </svg>
  );
}

type TraceabilityCaptionProps = {
  variant: "source" | "action";
  isDark?: boolean;
  className?: string;
};

/** Standard evidence caption beneath timeline events */
export function TraceabilityCaption({
  variant,
  isDark = false,
  className,
}: TraceabilityCaptionProps) {
  const text = variant === "source" ? "Source communication" : "Human action";

  return (
    <p
      className={cn(
        "font-medium leading-snug",
        isDark ? "text-muted-on-dark" : "text-muted",
        VISUAL_MIN_LABEL_CLASS,
        className,
      )}
    >
      {text}
    </p>
  );
}
