"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  CommunicationFragmentGrid,
  DestinationField,
  DestinationState,
  MobileStackStage,
  MobileStackedVisual,
  SignalDotRow,
  TrajectoryLine,
  VisualFrame,
  VisualStageLabel,
} from "@/components/visual-system";
import { cn } from "@/lib/cn";

/** Exactly five labels — no fragment-level copy */
const LABELS = {
  communications: "Ordinary communications",
  signals: "Risk signals",
  building: "Building attention",
  action: "Recommended next action",
  record: "Defensible record",
} as const;

const SIGNAL_FRAGMENT_INDICES = [1, 4, 7, 10, 13];

const ARIA_TITLE =
  "Ordinary communications emit risk signals that resolve into building attention, recommended next action, and defensible record";

function OutputCluster({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-2.5 lg:gap-3", className)}>
      <li>
        <DestinationState label={LABELS.building} />
      </li>
      <li>
        <DestinationState label={LABELS.action} primary />
      </li>
      <li>
        <DestinationState label={LABELS.record} />
      </li>
    </ul>
  );
}

function DesktopField({ reduceMotion }: { reduceMotion: boolean | null }) {
  const fade = {
    hidden: { opacity: 0, y: 6 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? undefined : "visible"}
      variants={fade}
      className="hidden md:grid md:grid-cols-[1fr_minmax(5rem,6rem)_1fr] md:items-stretch md:gap-3 lg:gap-4"
    >
      <div className="rounded-xl border border-border/50 bg-surface/80 p-4 sm:p-5">
        <VisualStageLabel>{LABELS.communications}</VisualStageLabel>
        <CommunicationFragmentGrid
          count={9}
          signalIndices={SIGNAL_FRAGMENT_INDICES.slice(0, 3)}
          className="mt-3"
        />
      </div>

      <div className="flex flex-col items-center justify-center gap-2 py-2">
        <div className="flex flex-col items-center gap-2 text-center">
          <VisualStageLabel className="text-sm sm:text-base">{LABELS.signals}</VisualStageLabel>
          <SignalDotRow className="justify-center" />
        </div>
        <TrajectoryLine direction="horizontal" className="w-full min-w-[3rem] opacity-60" idPrefix="sf-def-h" />
      </div>

      <DestinationField>
        <OutputCluster />
      </DestinationField>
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
        railClassName="left-4 top-4 bottom-4 from-border/70 via-[var(--signal-amber)]/40 to-[var(--signal-sage)]/50"
      >
        <MobileStackStage
          dotTone="neutral"
          step={
            <span
              className="block h-3 w-3 rounded-full border-2 border-elevated bg-border/80"
              aria-hidden="true"
            />
          }
        >
          <VisualStageLabel>{LABELS.communications}</VisualStageLabel>
          <CommunicationFragmentGrid
            count={6}
            signalIndices={SIGNAL_FRAGMENT_INDICES.slice(0, 3)}
            columns={3}
            className="mt-3"
          />
        </MobileStackStage>

        <MobileStackStage dotTone="friction">
          <VisualStageLabel>{LABELS.signals}</VisualStageLabel>
          <SignalDotRow className="mt-3" />
          <TrajectoryLine
            direction="vertical"
            className="mx-auto mt-3 h-10 w-4"
            idPrefix="sf-traj-v"
          />
        </MobileStackStage>

        <MobileStackStage dotTone="destination">
          <DestinationField className="p-4">
            <OutputCluster />
          </DestinationField>
        </MobileStackStage>
      </MobileStackedVisual>
    </motion.div>
  );
}

export function SignalField() {
  const reduceMotion = useReducedMotion();

  return (
    <VisualFrame
      labelCount={5}
      stackOnMobile
      title={ARIA_TITLE}
      className="panel relative overflow-hidden p-5 sm:p-6"
    >
      <div className="relative">
        <MobileStory reduceMotion={reduceMotion} />
        <DesktopField reduceMotion={reduceMotion} />
      </div>
    </VisualFrame>
  );
}
