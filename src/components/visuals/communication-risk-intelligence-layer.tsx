import {
  CommunicationFragmentTile,
  EvidenceTickRail,
  MobileStackStage,
  MobileStackedVisual,
  SignalDotRow,
  TrajectoryCurveGlyph,
  TrajectoryLine,
  VisualFrame,
  VisualFrameLabel,
  VisualStageLabel,
  visualPhaseColors,
} from "@/components/visual-system";
import { cn } from "@/lib/cn";
import { VISUAL_MIN_LABEL_CLASS } from "@/lib/visual-system/tokens";

/** Five layer labels — no sublabels inside the visual */
const LAYERS = [
  { id: "communications", label: "Communications", role: "base" as const },
  { id: "signals", label: "Risk signals", role: "signals" as const },
  { id: "issue", label: "Building attention", role: "structure" as const },
  { id: "portfolio", label: "Recommended next action", role: "structure" as const },
  { id: "record", label: "Issue record", role: "destination" as const },
];

function layerStyles(role: (typeof LAYERS)[number]["role"]) {
  if (role === "destination") {
    const c = visualPhaseColors.destination;
    return {
      backgroundColor: c.field,
      borderColor: c.border,
    };
  }
  if (role === "signals") {
    return {
      backgroundColor: "rgb(245 241 236 / 0.95)",
      borderColor: "var(--border)",
    };
  }
  return {
    backgroundColor: "rgb(245 241 236 / 0.85)",
    borderColor: "color-mix(in srgb, var(--border) 90%, var(--ink))",
  };
}

function LayerTexture({ role }: { role: (typeof LAYERS)[number]["role"] }) {
  if (role === "base") {
    return (
      <div className="flex flex-wrap gap-1.5" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <CommunicationFragmentTile key={i} signal={i === 1 || i === 3} size="sm" />
        ))}
      </div>
    );
  }
  if (role === "signals") {
    return <SignalDotRow size="sm" />;
  }
  if (role === "structure") {
    return <TrajectoryCurveGlyph />;
  }
  if (role === "destination") {
    return (
      <span
        className="hidden h-2 w-12 rounded-full sm:block"
        style={{ backgroundColor: "var(--signal-sage)", opacity: 0.45 }}
        aria-hidden="true"
      />
    );
  }
  return null;
}

type LayerBandProps = {
  layer: (typeof LAYERS)[number];
  index: number;
  stacked?: boolean;
};

function LayerBand({ layer, index, stacked = false }: LayerBandProps) {
  const styles = layerStyles(layer.role);
  const desktopIndent = stacked ? 0 : index * 12;

  return (
    <div
      className={cn(
        "relative rounded-xl border px-4 py-3.5 sm:px-5 sm:py-4",
        !stacked && "md:transition-[margin]",
      )}
      style={{
        ...styles,
        marginLeft: stacked ? undefined : desktopIndent,
        marginRight: stacked ? undefined : (LAYERS.length - 1 - index) * 8,
        zIndex: index + 1,
      }}
    >
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <VisualStageLabel className="sm:text-base">{layer.label}</VisualStageLabel>
        <LayerTexture role={layer.role} />
      </div>
    </div>
  );
}

function DesktopLayerStack() {
  return (
    <div className="relative hidden md:block">
      <div className="absolute bottom-6 left-3 top-6 flex w-4 flex-col items-center">
        <EvidenceTickRail />
        <div
          className="mt-1 w-0.5 flex-1 rounded-full bg-gradient-to-b from-[var(--signal-terracotta)]/35 via-[var(--signal-amber)]/30 to-[var(--signal-sage)]/55"
          aria-hidden="true"
        />
      </div>

      <div className="relative ml-8 space-y-2 pb-1 pt-1">
        {[...LAYERS].reverse().map((layer, reverseIndex) => {
          const index = LAYERS.length - 1 - reverseIndex;
          return <LayerBand key={layer.id} layer={layer} index={index} />;
        })}
      </div>

      <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 lg:block">
        <TrajectoryLine direction="vertical" className="h-32 w-4" idPrefix="cri-traj" />
      </div>
    </div>
  );
}

function mobileDotTone(role: (typeof LAYERS)[number]["role"]) {
  if (role === "destination") return "destination" as const;
  if (role === "signals") return "friction" as const;
  return "neutral" as const;
}

function MobileLayerStack() {
  return (
    <MobileStackedVisual
      visibleClassName="md:hidden"
      className="space-y-2.5"
      railClassName="left-3 top-4 bottom-4 from-border/80 via-[var(--signal-amber)]/35 to-[var(--signal-sage)]/50"
    >
      {[...LAYERS].reverse().map((layer, reverseIndex) => {
        const index = LAYERS.length - 1 - reverseIndex;
        return (
          <MobileStackStage
            key={layer.id}
            dotTone={mobileDotTone(layer.role)}
            className="pl-8"
          >
            <LayerBand layer={layer} index={index} stacked />
          </MobileStackStage>
        );
      })}
    </MobileStackedVisual>
  );
}

export function CommunicationRiskIntelligenceLayer() {
  return (
    <VisualFrame
      labelCount={5}
      stackOnMobile
      title="Risk brief flow from communications through risk signals and building attention to recommended next action and issue record"
      className="relative overflow-hidden rounded-2xl border border-border/60 bg-elevated/90 shadow-panel"
    >
      <div className="relative border-b border-border/60 px-5 py-4 sm:px-7">
        <VisualFrameLabel className="mb-1">From communications to record</VisualFrameLabel>
        <p className={cn("font-medium text-ink-soft", VISUAL_MIN_LABEL_CLASS, "sm:text-base")}>
          Risk signals linked to buildings, recommended next actions, draft replies, and the
          issue record — not an inbox or ticketing replacement
        </p>
      </div>

      <div className="relative px-4 py-5 sm:px-6 sm:py-6">
        <MobileLayerStack />
        <DesktopLayerStack />
      </div>
    </VisualFrame>
  );
}
