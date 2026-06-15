import { cn } from "@/lib/cn";
import {
  DottedTraceLine,
  TraceabilityCaption,
} from "@/components/visual-system/evidence-link";
import {
  NODE_SIZE_CLASS,
  NODE_SIZE_COMPACT_CLASS,
  timelineEventToneAccent,
  timelineNodeStyle,
  timelineStageColors,
  TRAJECTORY_RAIL_HORIZONTAL,
  VISUAL_MIN_LABEL_CLASS,
  type TimelineEventTone,
} from "@/lib/visual-system/tokens";
import { TrajectoryGradientRail } from "@/components/visual-system/trajectory-line";

type TimelineNodeProps = {
  /** 1-based stage index (1–5) */
  step: number;
  label: string;
  sublabel?: string;
  layout?: "horizontal" | "vertical";
  className?: string;
  isDark?: boolean;
};

/**
 * Operational timeline node — numbered stage in the warm → sage spectrum.
 */
export function TimelineNode({
  step,
  label,
  sublabel,
  layout = "vertical",
  className,
  isDark = false,
}: TimelineNodeProps) {
  const index = Math.min(Math.max(step, 1), timelineStageColors.length) - 1;
  const accent = timelineStageColors[index];

  if (layout === "horizontal") {
    return (
      <li
        className={cn(
          "relative flex flex-col items-center text-center",
          VISUAL_MIN_LABEL_CLASS,
          className,
        )}
      >
        <TimelineNodeDot step={step} accent={accent} isDark={isDark} />
        <p className={cn("mt-4 font-semibold text-ink", isDark && "text-on-dark")}>{label}</p>
        {sublabel ? (
          <p className={cn("mt-1 text-muted", isDark && "text-muted-on-dark")}>{sublabel}</p>
        ) : null}
      </li>
    );
  }

  return (
    <li className={cn("relative flex items-start gap-4", VISUAL_MIN_LABEL_CLASS, className)}>
      <TimelineNodeDot step={step} accent={accent} isDark={isDark} />
      <div className="pt-2">
        <p className={cn("font-semibold text-ink", isDark && "text-on-dark")}>{label}</p>
        {sublabel ? (
          <p className={cn("mt-1 text-muted", isDark && "text-muted-on-dark")}>{sublabel}</p>
        ) : null}
      </div>
    </li>
  );
}

export function TimelineNodeDot({
  step,
  accent,
  isDark,
  compact = false,
  className,
}: {
  step: number;
  accent: string;
  isDark: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative z-10 flex shrink-0 items-center justify-center rounded-full border-2 font-semibold tabular-nums",
        compact ? NODE_SIZE_COMPACT_CLASS : NODE_SIZE_CLASS,
        compact && "text-sm sm:text-base",
        className,
      )}
      style={{
        ...timelineNodeStyle(accent, isDark),
        color: isDark ? "var(--on-dark)" : "var(--ink)",
      }}
    >
      {step}
    </span>
  );
}

type TimelineEventNodeProps = {
  step: number;
  label: string;
  tone: TimelineEventTone;
  link: "source" | "action";
  isDark?: boolean;
  className?: string;
};

/**
 * Defensible timeline event — node, label, dotted evidence link to source or action.
 */
export function TimelineEventNode({
  step,
  label,
  tone,
  link,
  isDark = false,
  className,
}: TimelineEventNodeProps) {
  const accent = timelineEventToneAccent(tone);

  return (
    <li
      className={cn(
        "relative flex min-w-0 flex-col items-center px-0.5 text-center",
        VISUAL_MIN_LABEL_CLASS,
        className,
      )}
    >
      <TimelineNodeDot step={step} accent={accent} isDark={isDark} compact />
      <p
        className={cn(
          "mt-3 font-semibold leading-snug",
          isDark ? "text-on-dark" : "text-ink",
        )}
      >
        {label}
      </p>
      <DottedTraceLine isDark={isDark} />
      <TraceabilityCaption variant={link} isDark={isDark} />
    </li>
  );
}

export type TimelineStage = {
  label: string;
  sublabel?: string;
};

type TimelineNodeRailProps = {
  stages: TimelineStage[];
  layout?: "horizontal" | "vertical";
  isDark?: boolean;
  className?: string;
  /** Horizontal rail only at xl+ — stacks on smaller viewports */
  horizontalFrom?: "xl" | "lg";
};

const defaultOperationalStages: TimelineStage[] = [
  { label: "Communication", sublabel: "Source received" },
  { label: "Signal", sublabel: "Risk identified" },
  { label: "Issue", sublabel: "Matter linked" },
  { label: "Action", sublabel: "Progress logged" },
  { label: "Record", sublabel: "Timeline preserved" },
];

/**
 * Composed five-stage rail using TimelineNode primitives.
 * Mobile: vertical stack. Desktop: horizontal with centred connector line.
 */
export function TimelineNodeRail({
  stages = defaultOperationalStages,
  layout,
  isDark = false,
  className,
  horizontalFrom = "xl",
}: TimelineNodeRailProps) {
  const horizontalVisibility =
    layout === "horizontal"
      ? "block"
      : layout === "vertical"
        ? "hidden"
        : horizontalFrom === "xl"
          ? "hidden xl:block"
          : "hidden lg:block";

  const verticalVisibility =
    layout === "vertical"
      ? "block"
      : layout === "horizontal"
        ? "hidden"
        : horizontalFrom === "xl"
          ? "block xl:hidden"
          : "block lg:hidden";

  return (
    <>
      {layout !== "vertical" ? (
        <div className={cn("relative px-6 py-10", horizontalVisibility, className)}>
          <div
            className={cn(
              "pointer-events-none absolute inset-x-[10%] top-6 h-0.5 -translate-y-1/2 opacity-45",
              TRAJECTORY_RAIL_HORIZONTAL,
            )}
            aria-hidden="true"
          />
          <ol className="relative grid grid-cols-5 gap-4">
            {stages.map((stage, index) => (
              <TimelineNode
                key={stage.label}
                step={index + 1}
                label={stage.label}
                sublabel={stage.sublabel}
                layout="horizontal"
                isDark={isDark}
              />
            ))}
          </ol>
        </div>
      ) : null}

      {layout !== "horizontal" ? (
        <div className={cn("relative px-5 py-6 sm:px-6 sm:py-7", verticalVisibility)}>
          <ol className="relative space-y-5">
            <span
              className={cn(
                "pointer-events-none absolute left-6 top-3 bottom-3 w-0.5 -translate-x-1/2",
                isDark ? "bg-white/15" : "bg-border/70",
              )}
              aria-hidden="true"
            />
            {stages.map((stage, index) => (
              <TimelineNode
                key={stage.label}
                step={index + 1}
                label={stage.label}
                sublabel={stage.sublabel}
                layout="vertical"
                isDark={isDark}
              />
            ))}
          </ol>
        </div>
      ) : null}
    </>
  );
}

type TimelineEventRailProps = {
  events: Array<{
    label: string;
    tone: TimelineEventTone;
    link: "source" | "action";
  }>;
  isDark?: boolean;
  className?: string;
};

/** Horizontal defensible timeline rail — desktop only; pair with MobileStackedVisual */
export function TimelineEventRail({
  events,
  isDark = false,
  className,
}: TimelineEventRailProps) {
  return (
    <div className={cn("relative hidden lg:block", className)}>
      <TrajectoryGradientRail orientation="horizontal" />
      <ol className="relative grid grid-cols-6 gap-1.5 xl:gap-2">
        {events.map((event, index) => (
          <TimelineEventNode
            key={event.label}
            step={index + 1}
            label={event.label}
            tone={event.tone}
            link={event.link}
            isDark={isDark}
          />
        ))}
      </ol>
    </div>
  );
}
