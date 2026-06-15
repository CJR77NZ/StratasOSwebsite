"use client";

import {
  PortfolioMapNode,
  SignalDot,
  VisualFrame,
  VisualFrameLabel,
  type PortfolioMapNodeState,
} from "@/components/visual-system";
import { cn } from "@/lib/cn";
import {
  PORTFOLIO_BUILDINGS,
  type PortfolioBuildingId,
} from "@/lib/portfolio-buildings";
import { VISUAL_MIN_LABEL_CLASS } from "@/lib/visual-system/tokens";

/** Exactly five state labels — legend only, no per-building copy */
const STATES = [
  { id: "quiet", label: "Quiet buildings", tone: "stone" as const },
  { id: "emerging", label: "Pressure emerging", tone: "amber" as const },
  { id: "support", label: "Needs support", tone: "terracotta" as const },
  { id: "action", label: "Action underway", tone: "blend" as const },
  { id: "record", label: "Record building", tone: "sage" as const },
];

/** Desktop portfolio field — mostly quiet, few differentiated nodes */
const DESKTOP_GRID: PortfolioMapNodeState[] = [
  "quiet",
  "quiet",
  "quiet",
  "quiet",
  "quiet",
  "emerging",
  "quiet",
  "quiet",
  "quiet",
  "quiet",
  "support",
  "quiet",
  "quiet",
  "action",
  "quiet",
  "record",
  "quiet",
  "quiet",
  "quiet",
  "quiet",
];

/** Mobile — fewer nodes, same story */
const MOBILE_GRID: PortfolioMapNodeState[] = [
  "quiet",
  "quiet",
  "quiet",
  "emerging",
  "support",
  "record",
];

const BUILDING_BY_GRID_INDEX = Object.fromEntries(
  PORTFOLIO_BUILDINGS.map((b) => [b.mapGridIndex, b.id]),
) as Record<number, PortfolioBuildingId>;

type PortfolioPressureMapProps = {
  selectedBuildingId?: PortfolioBuildingId;
  onSelectBuilding?: (id: PortfolioBuildingId) => void;
};

function LegendSwatch({ tone }: { tone: (typeof STATES)[number]["tone"] }) {
  if (tone === "stone") {
    return <span className="h-2.5 w-2.5 rounded-full bg-border" aria-hidden="true" />;
  }
  if (tone === "amber") {
    return <SignalDot tone="cluster" emphasized size="sm" />;
  }
  if (tone === "terracotta") {
    return <SignalDot tone="extracted" emphasized size="sm" />;
  }
  if (tone === "blend") {
    return (
      <span className="flex h-2.5 w-4 items-center gap-0.5" aria-hidden="true">
        <SignalDot tone="cluster" size="sm" className="opacity-60" />
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: "var(--signal-sage)", opacity: 0.7 }}
        />
      </span>
    );
  }
  return (
    <span
      className="h-2.5 w-2.5 rounded-full"
      style={{ backgroundColor: "var(--signal-sage)" }}
      aria-hidden="true"
    />
  );
}

function Legend() {
  return (
    <ul
      className={cn(
        "grid gap-2 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3",
        VISUAL_MIN_LABEL_CLASS,
      )}
    >
      {STATES.map((state) => (
        <li
          key={state.id}
          className="flex items-center gap-2 rounded-lg border border-border/45 bg-elevated/80 px-3 py-2"
        >
          <LegendSwatch tone={state.tone} />
          <span className="font-medium text-ink-soft">{state.label}</span>
        </li>
      ))}
    </ul>
  );
}

function InteractiveMapNode({
  state,
  index,
  selectedBuildingId,
  onSelectBuilding,
}: {
  state: PortfolioMapNodeState;
  index: number;
  selectedBuildingId?: PortfolioBuildingId;
  onSelectBuilding?: (id: PortfolioBuildingId) => void;
}) {
  const buildingId = BUILDING_BY_GRID_INDEX[index];
  const isInteractive = Boolean(buildingId && onSelectBuilding);
  const isSelected = buildingId != null && buildingId === selectedBuildingId;

  const node = <PortfolioMapNode state={state} />;

  if (!isInteractive || !buildingId) {
    return (
      <li className="flex items-center justify-center" aria-hidden="true">
        {node}
      </li>
    );
  }

  const building = PORTFOLIO_BUILDINGS.find((b) => b.id === buildingId);

  return (
    <li className="flex items-center justify-center">
      <button
        type="button"
        aria-label={`${building?.building ?? "Building"} — view building attention`}
        aria-pressed={isSelected}
        onClick={() => onSelectBuilding?.(buildingId)}
        className={cn(
          "rounded-xl transition-[box-shadow,transform] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--signal-sage)]",
          isSelected && "ring-2 ring-[var(--signal-sage)]/55 ring-offset-2 ring-offset-elevated",
        )}
      >
        {node}
      </button>
    </li>
  );
}

function PortfolioGrid({
  nodes,
  className,
  selectedBuildingId,
  onSelectBuilding,
}: {
  nodes: PortfolioMapNodeState[];
  className?: string;
  selectedBuildingId?: PortfolioBuildingId;
  onSelectBuilding?: (id: PortfolioBuildingId) => void;
}) {
  return (
    <ul
      className={cn(
        "grid grid-cols-4 gap-2 sm:grid-cols-5 sm:gap-2.5",
        className,
      )}
    >
      {nodes.map((state, index) => (
        <InteractiveMapNode
          key={index}
          state={state}
          index={index}
          selectedBuildingId={selectedBuildingId}
          onSelectBuilding={onSelectBuilding}
        />
      ))}
    </ul>
  );
}

function MobileFlow() {
  const steps = [
    {
      title: STATES[0].label,
      copy: "Most of the portfolio shows no emerging pressure.",
      nodes: MOBILE_GRID.filter((n) => n === "quiet").slice(0, 3),
    },
    {
      title: `${STATES[1].label} · ${STATES[2].label}`,
      copy: "A small number of buildings show rings or signal density — support-oriented attention.",
      nodes: ["emerging", "support"] as PortfolioMapNodeState[],
    },
    {
      title: `${STATES[3].label} · ${STATES[4].label}`,
      copy: "Structured response and defensible issue record — not manager scoring.",
      nodes: ["action", "record"] as PortfolioMapNodeState[],
    },
  ];

  return (
    <ol className={cn("space-y-5 md:hidden", VISUAL_MIN_LABEL_CLASS)}>
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="rounded-xl border border-border/50 bg-surface/70 p-4"
        >
          <p className="text-base font-semibold text-ink">{step.title}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">{step.copy}</p>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {step.nodes.map((state, nodeIndex) => (
              <li key={`${index}-${nodeIndex}`}>
                <PortfolioMapNode state={state} />
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

export function PortfolioPressureMap({
  selectedBuildingId,
  onSelectBuilding,
}: PortfolioPressureMapProps = {}) {
  return (
    <VisualFrame
      labelCount={5}
      stackOnMobile
      title="Portfolio map showing mostly quiet buildings with a few needing attention and recommended support"
      className="overflow-hidden rounded-2xl border border-border/55 bg-elevated shadow-premium ring-1 ring-black/[0.03]"
    >
      <div className="border-b border-border/65 bg-elevated px-5 py-4 sm:px-6">
        <VisualFrameLabel className="mb-1.5">Buildings needing attention</VisualFrameLabel>
        <p className={cn("font-semibold text-ink", VISUAL_MIN_LABEL_CLASS, "sm:text-base")}>
          See which buildings need attention across the portfolio — not a manager ranking
        </p>
      </div>

      <div className="space-y-5 p-4 sm:p-5">
        <MobileFlow />

        <div className="hidden md:block">
          <PortfolioGrid
            nodes={DESKTOP_GRID}
            selectedBuildingId={selectedBuildingId}
            onSelectBuilding={onSelectBuilding}
          />
          {onSelectBuilding ? (
            <p className={cn("mt-3 text-muted", VISUAL_MIN_LABEL_CLASS)}>
              Select a highlighted building to view attention detail — samples only, not ranked.
            </p>
          ) : null}
        </div>

        <Legend />
      </div>

      <div className="border-t border-border/65 bg-[var(--signal-sage-field)] px-5 py-3.5 sm:px-6">
        <p className={cn("leading-relaxed text-muted", VISUAL_MIN_LABEL_CLASS)}>
          A live portfolio view of building attention and recommended support — human-reviewed,
          not scoring or legal prediction.
        </p>
      </div>
    </VisualFrame>
  );
}
