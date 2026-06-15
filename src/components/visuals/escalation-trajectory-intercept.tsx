"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  CommunicationFragmentGrid,
  EscalationInterceptChart,
  IntelligenceCore,
  MobileStackStage,
  MobileStackedVisual,
  SignalConvergenceStage,
  VisualStageLabel,
} from "@/components/visual-system";
import { cn } from "@/lib/cn";
import { VISUAL_MIN_LABEL_CLASS } from "@/lib/visual-system/tokens";

/** One primary label per zone — supporting copy lives in page headline, not the visual */
const ZONE_LABELS = {
  communications: "Ordinary communications",
  signals: "Risk signals",
} as const;

const SIGNAL_FRAGMENT_INDICES = [1, 3, 5, 8, 11, 14, 17, 20];

const ARIA_TITLE =
  "Ordinary communications contain risk signals that converge in StrataOS, surfacing issue pressure and trajectory for earlier intervention with recommended next actions, draft replies, and defensible issue records before an expensive dispute";

function ZoneCommunications({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border border-border/45 bg-surface-warm/35",
        compact ? "p-4" : "h-full p-4 lg:p-5",
      )}
    >
      <VisualStageLabel>{ZONE_LABELS.communications}</VisualStageLabel>
      <CommunicationFragmentGrid
        count={compact ? 9 : 21}
        signalIndices={SIGNAL_FRAGMENT_INDICES.slice(0, compact ? 4 : 8)}
        columns={compact ? 3 : 5}
        size="sm"
        className="mt-3 flex-1 content-center lg:mt-4"
      />
    </div>
  );
}

function DesktopFourZone({ reduceMotion }: { reduceMotion: boolean | null }) {
  const fade = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? undefined : "visible"}
      variants={fade}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="hidden md:grid md:min-h-[320px] md:grid-cols-[1.05fr_0.72fr_0.88fr_1.15fr] md:items-stretch md:gap-3 lg:min-h-[340px] lg:gap-4 xl:gap-5"
    >
      <ZoneCommunications />

      <div className="flex flex-col justify-center rounded-2xl border border-border/40 bg-elevated/50 px-3 py-4 lg:px-4">
        <SignalConvergenceStage title={ZONE_LABELS.signals} />
      </div>

      <div className="flex items-center justify-center rounded-2xl border border-border/40 bg-elevated/60 px-3 py-4 lg:px-4">
        <IntelligenceCore />
      </div>

      <div className="flex items-center rounded-2xl border border-border/45 bg-[var(--signal-sage-field)]/35 px-3 py-4 lg:px-4 lg:py-5">
        <EscalationInterceptChart className="flex-1" />
      </div>
    </motion.div>
  );
}

function MobileStory({ reduceMotion }: { reduceMotion: boolean | null }) {
  const fade = {
    hidden: { opacity: 0, y: 6 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? undefined : "visible"}
      variants={fade}
    >
      <MobileStackedVisual
        visibleClassName="md:hidden"
        className="space-y-6"
        railClassName="left-4 top-4 bottom-4 from-border/75 via-[var(--signal-terracotta)]/30 via-50% to-[var(--signal-sage)]/45"
      >
        <MobileStackStage dotTone="neutral">
          <ZoneCommunications compact />
        </MobileStackStage>

        <MobileStackStage dotTone="friction">
          <div className="rounded-xl border border-border/45 bg-elevated/70 p-4">
            <SignalConvergenceStage title={ZONE_LABELS.signals} orientation="vertical" />
          </div>
        </MobileStackStage>

        <MobileStackStage dotTone="interpret">
          <div className="flex justify-center rounded-xl border border-border/45 bg-elevated/70 p-4">
            <IntelligenceCore compact />
          </div>
        </MobileStackStage>

        <MobileStackStage dotTone="destination">
          <div className="rounded-xl border border-[var(--signal-sage)]/30 bg-[var(--signal-sage-field)]/40 p-4">
            <EscalationInterceptChart compact showOutputLabels />
          </div>
        </MobileStackStage>
      </MobileStackedVisual>
    </motion.div>
  );
}

export function EscalationTrajectoryIntercept() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="img"
      aria-label={ARIA_TITLE}
      className={cn("relative w-full", VISUAL_MIN_LABEL_CLASS)}
    >
      <MobileStory reduceMotion={reduceMotion} />
      <DesktopFourZone reduceMotion={reduceMotion} />
    </div>
  );
}
