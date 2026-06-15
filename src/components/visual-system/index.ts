/**
 * StrataOS marketing visual system — concept illustration primitives.
 *
 * ## Colour roles
 * - Terracotta / rust → input, friction, extracted signals (never destination)
 * - Amber / sand → interpret phase, structure in flight
 * - Sage / olive → destination, actioned, resolved, recorded (never friction)
 * - No traffic-light red / yellow / green status colours
 *
 * ## Typography
 * - Minimum label size inside visuals: 14px (`VISUAL_MIN_LABEL_CLASS` / `text-sm`)
 * - Max 5–7 labels per composed visual (`VisualFrame` warns in dev)
 *
 * ## Responsive
 * - Mobile: simplify stages (`MobileStackedVisual`) — never shrink below 14px
 * - Must remain legible at 67% browser zoom
 *
 * ## Usage
 * ```tsx
 * import {
 *   VisualFrame,
 *   CommunicationFragmentGrid,
 *   SignalDotRow,
 *   DestinationField,
 *   TimelineEventRail,
 * } from "@/components/visual-system";
 * ```
 *
 * Marketing / white paper / LinkedIn / pilot assets only — not product app UI.
 */

export { VisualFrame } from "./visual-frame";

export { VisualFrameLabel } from "./visual-frame-label";

export {
  CommunicationFragment,
  CommunicationFragmentBars,
  CommunicationFragmentGrid,
  CommunicationFragmentGroup,
  CommunicationFragmentTile,
} from "./communication-fragment";

export {
  SignalDot,
  SignalDotRow,
  SignalMark,
  SignalMarkRow,
  ResearchSignalMark,
} from "./signal-mark";

export {
  TrajectoryLine,
  TrajectoryConnector,
  TrajectoryCurveGlyph,
  TrajectoryGradientRail,
} from "./trajectory-line";

export { PressureRing } from "./pressure-ring";

export {
  BuildingGlyph,
  BuildingNode,
  BuildingNodeList,
  PortfolioMapNode,
  type BuildingGlyphVariant,
  type PortfolioMapNodeState,
} from "./building-node";

export {
  DottedTraceLine,
  EvidenceLink,
  EvidenceLinkBridge,
  EvidenceTickRail,
  TraceabilityCaption,
} from "./evidence-link";

export {
  TimelineNode,
  TimelineNodeDot,
  TimelineNodeRail,
  TimelineEventNode,
  TimelineEventRail,
  type TimelineStage,
} from "./timeline-node";

export {
  DestinationState,
  DestinationPanel,
  DestinationField,
  TransformationBanner,
} from "./destination-state";

export {
  VisualStageLabel,
  MobileStackedVisual,
  MobileStackStage,
} from "./mobile-stacked-visual";

export { IntelligenceCore } from "./intelligence-core";

export {
  SignalConvergenceBridge,
  SignalConvergenceStage,
} from "./signal-convergence-bridge";

export {
  EscalationInterceptChart,
  INTERVENTION_OUTPUTS,
} from "./escalation-intercept-chart";

export {
  VISUAL_MAX_LABELS,
  VISUAL_MIN_LABEL_CLASS,
  VISUAL_RECOMMENDED_LABELS,
  NODE_SIZE_CLASS,
  NODE_SIZE_COMPACT_CLASS,
  TRAJECTORY_RAIL_HORIZONTAL,
  TRAJECTORY_RAIL_VERTICAL,
  timelineEventToneAccent,
  timelineNodeStyle,
  visualPhaseColors,
  timelineStageColors,
  type TimelineEventTone,
  type VisualPhase,
} from "@/lib/visual-system";

export {
  VisualSvgDefs,
  TrajectoryPath,
  VisualSvgRoot,
} from "@/lib/visual-system/svg-helpers";
