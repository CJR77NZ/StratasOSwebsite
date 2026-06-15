import {
  DottedTraceLine,
  MobileStackStage,
  MobileStackedVisual,
  TimelineEventRail,
  TimelineNodeDot,
  TraceabilityCaption,
  VisualFrame,
  VisualFrameLabel,
  timelineEventToneAccent,
  type TimelineEventTone,
} from "@/components/visual-system";
import { cn } from "@/lib/cn";

type LinkType = "source" | "action";

type TimelineEvent = {
  label: string;
  link: LinkType;
  tone: TimelineEventTone;
};

const EVENTS: TimelineEvent[] = [
  {
    label: "First complaint received",
    link: "source",
    tone: "friction",
  },
  {
    label: "Repeat complaint signal",
    link: "source",
    tone: "friction",
  },
  {
    label: "Contractor action booked",
    link: "action",
    tone: "progress",
  },
  {
    label: "Written update sent",
    link: "action",
    tone: "progress",
  },
  {
    label: "Committee update added",
    link: "action",
    tone: "progress",
  },
  {
    label: "Resolution confirmed",
    link: "action",
    tone: "resolved",
  },
];

const MOBILE_STAGES = [
  {
    id: "source",
    label: "Source",
    summary: "First complaint received",
    tone: "friction" as const,
    link: "source" as const,
  },
  {
    id: "signal",
    label: "Signal",
    summary: "Repeat complaint signal",
    tone: "friction" as const,
    link: "source" as const,
  },
  {
    id: "action",
    label: "Action",
    summary: "Contractor booked, updates sent, committee briefed",
    tone: "progress" as const,
    link: "action" as const,
  },
  {
    id: "record",
    label: "Record",
    summary: "Resolution confirmed",
    tone: "resolved" as const,
    link: "action" as const,
  },
];

function MobileTimeline({ isDark }: { isDark: boolean }) {
  return (
    <MobileStackedVisual visibleClassName="lg:hidden">
      {MOBILE_STAGES.map((stage, index) => (
        <MobileStackStage
          key={stage.id}
          step={
            <TimelineNodeDot
              step={index + 1}
              accent={timelineEventToneAccent(stage.tone)}
              isDark={isDark}
              compact
              className="text-sm"
            />
          }
          className="pl-12"
        >
          <p
            className={cn(
              "text-base font-semibold leading-tight",
              isDark ? "text-on-dark" : "text-ink",
            )}
          >
            {stage.label}
          </p>
          <p
            className={cn(
              "mt-1.5 text-sm leading-relaxed",
              isDark ? "text-on-dark-soft" : "text-ink-soft",
            )}
          >
            {stage.summary}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <DottedTraceLine orientation="horizontal" isDark={isDark} />
            <TraceabilityCaption variant={stage.link} isDark={isDark} className="text-left" />
          </div>
        </MobileStackStage>
      ))}
    </MobileStackedVisual>
  );
}

type DefensibleTimelineProps = {
  tone?: "light" | "dark";
};

export function DefensibleTimeline({ tone = "light" }: DefensibleTimelineProps) {
  const isDark = tone === "dark";

  return (
    <VisualFrame
      labelCount={6}
      title="Operational timeline from first complaint through actions to resolution, each linked to source communication or human action"
      className={cn("relative overflow-hidden", isDark ? "panel-glass" : "panel")}
    >
      <div
        className={cn(
          "relative border-b px-5 py-5 sm:px-6",
          isDark ? "border-border-on-dark bg-white/[0.03]" : "border-border/80 bg-muted-surface/40",
        )}
      >
        <VisualFrameLabel isDark={isDark} className="mb-2">
          Defensible issue record
        </VisualFrameLabel>
        <p
          className={cn(
            "text-sm leading-relaxed sm:text-base",
            isDark ? "text-on-dark-soft" : "text-ink-soft",
          )}
        >
          A source-backed trail linking communications, recommended actions, and replies —
          human-controlled, not legal prediction.
        </p>
      </div>

      <div className="relative px-4 py-6 sm:px-6 sm:py-8 lg:px-6 lg:py-10 xl:px-8">
        <TimelineEventRail events={EVENTS} isDark={isDark} />
        <MobileTimeline isDark={isDark} />
      </div>
    </VisualFrame>
  );
}

/** @deprecated Use DefensibleTimeline */
export function OperationalTimeline(props: DefensibleTimelineProps) {
  return <DefensibleTimeline {...props} />;
}
