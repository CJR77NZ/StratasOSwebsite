import {
  BuildingNodeList,
  CommunicationFragmentGroup,
  DestinationPanel,
  SignalMarkRow,
  TransformationBanner,
  TrajectoryConnector,
  VisualFrame,
} from "@/components/visual-system";

const INPUT_LABELS = [
  "Complaints",
  "Follow-ups",
  "Legal language",
  "Contractor friction",
];

const INTERPRET_LABELS = ["Risk signals", "Building attention", "Issue pressure"];

const OUTPUT_ITEMS = [
  { label: "Recommended next action", primary: true },
  { label: "Manager-reviewed draft reply" },
  { label: "Defensible issue record" },
];

/**
 * Reference composition showing how visual-system primitives assemble a hero snapshot.
 * Not wired to the homepage — import primitives directly in section visuals.
 */
export function HeroSnapshotComposition() {
  const labelCount =
    INPUT_LABELS.length + INTERPRET_LABELS.length + OUTPUT_ITEMS.length + 1;

  return (
    <VisualFrame labelCount={labelCount} className="rounded-2xl border border-border/35 p-5 sm:p-6">
      <div className="vs-stack-on-mobile grid gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch lg:gap-3">
        <div className="rounded-2xl border border-[var(--signal-terracotta)]/22 p-4 sm:p-5" style={{ backgroundColor: "rgb(182 92 74 / 0.1)" }}>
          <p className="text-lg font-semibold text-ink sm:text-xl">Many communications</p>
          <CommunicationFragmentGroup labels={INPUT_LABELS} className="mt-3" />
        </div>

        <TrajectoryConnector className="vs-hide-on-mobile hidden lg:flex" />

        <div className="rounded-2xl border border-border/55 bg-elevated/95 p-4 sm:p-5">
          <p className="text-sm font-semibold text-muted sm:text-base">StrataOS</p>
          <SignalMarkRow labels={INTERPRET_LABELS} tone="extracted" className="mt-3" />
        </div>

        <TrajectoryConnector className="vs-hide-on-mobile hidden lg:flex" />

        <DestinationPanel title="Live portfolio risk brief" items={OUTPUT_ITEMS} />
      </div>

      <TransformationBanner text="Communications become a live portfolio risk brief" className="mt-5" />
    </VisualFrame>
  );
}

export function BuildingPressureComposition() {
  return (
    <VisualFrame labelCount={3} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
      <BuildingNodeList
        items={[
          { label: "Harbour View Towers", sublabel: "Sarah Morgan", phase: "pressure" },
          { label: "The Masonry", sublabel: "James Patel", phase: "neutral" },
        ]}
        className="flex-1"
      />
    </VisualFrame>
  );
}
