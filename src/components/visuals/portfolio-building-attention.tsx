"use client";

import { VisualFrameLabel } from "@/components/visual-system";
import { cn } from "@/lib/cn";
import {
  DEFAULT_PORTFOLIO_BUILDING_ID,
  PORTFOLIO_BUILDINGS,
  type PortfolioBuilding,
  type PortfolioBuildingId,
  toneAccent,
} from "@/lib/portfolio-buildings";
import { VISUAL_MIN_LABEL_CLASS } from "@/lib/visual-system/tokens";

type PortfolioBuildingAttentionProps = {
  selectedId: PortfolioBuildingId;
  onSelect: (id: PortfolioBuildingId) => void;
};

function FieldRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className={cn("font-semibold text-muted", VISUAL_MIN_LABEL_CLASS)}>{label}</p>
      <p className={cn("mt-1 leading-relaxed text-ink-soft", VISUAL_MIN_LABEL_CLASS)}>{value}</p>
    </div>
  );
}

function BuildingSelector({
  selectedId,
  onSelect,
  className,
}: PortfolioBuildingAttentionProps & { className?: string }) {
  return (
    <div
      role="tablist"
      aria-label="Building attention samples"
      className={cn("flex flex-wrap gap-2", className)}
    >
      {PORTFOLIO_BUILDINGS.map((building) => {
        const isSelected = building.id === selectedId;
        return (
          <button
            key={building.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(building.id)}
            className={cn(
              "rounded-lg border px-3.5 py-2.5 text-left transition-colors",
              VISUAL_MIN_LABEL_CLASS,
              isSelected
                ? "border-[var(--signal-sage)]/45 bg-[var(--signal-sage-field)] font-semibold text-ink shadow-soft"
                : "border-border/55 bg-elevated/80 font-medium text-ink-soft hover:border-border hover:bg-elevated",
            )}
          >
            {building.building}
          </button>
        );
      })}
    </div>
  );
}

function BuildingDetailCard({ building, compact }: { building: PortfolioBuilding; compact?: boolean }) {
  return (
    <article
      className={cn(
        "rounded-xl border border-border/55 bg-surface-warm/40",
        compact ? "p-4" : "p-4 sm:p-5",
      )}
      style={{
        borderLeftWidth: "4px",
        borderLeftColor: `color-mix(in srgb, ${toneAccent[building.tone]} 50%, transparent)`,
      }}
    >
      <div>
        <p className={cn("font-semibold text-ink", VISUAL_MIN_LABEL_CLASS, !compact && "sm:text-base")}>
          {building.building}
        </p>
        <p
          className={cn("mt-1 font-medium", VISUAL_MIN_LABEL_CLASS)}
          style={{ color: toneAccent[building.tone] }}
        >
          {building.attention}
        </p>
      </div>

      <div
        className={cn(
          "mt-4 grid gap-3 border-t border-border/45 pt-4",
          compact ? "grid-cols-1" : "sm:grid-cols-2",
        )}
      >
        <FieldRow label="Why it matters" value={building.whyItMatters} />
        <FieldRow label="Recommended next action" value={building.supportPath} />
        <FieldRow label="Issue record" value={building.recordStatus} />
      </div>
    </article>
  );
}

export function PortfolioBuildingAttention({
  selectedId = DEFAULT_PORTFOLIO_BUILDING_ID,
  onSelect,
}: PortfolioBuildingAttentionProps) {
  const selected =
    PORTFOLIO_BUILDINGS.find((b) => b.id === selectedId) ?? PORTFOLIO_BUILDINGS[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-border/55 bg-elevated shadow-premium ring-1 ring-black/[0.03]">
      <div className="border-b border-border/65 bg-elevated px-5 py-4 sm:px-6">
        <VisualFrameLabel className="mb-1.5">Building attention detail</VisualFrameLabel>
        <p className={cn("font-semibold text-ink", VISUAL_MIN_LABEL_CLASS, "sm:text-base")}>
          Why risk is building — with recommended next actions linked to the issue record
        </p>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BuildingSelector selectedId={selectedId} onSelect={onSelect} className="hidden md:flex" />

        {/* Desktop — single selected building */}
        <div className="hidden md:block" role="tabpanel">
          <BuildingDetailCard building={selected} />
        </div>

        {/* Mobile — horizontal snap carousel */}
        <div className="md:hidden">
          <ul className="-mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {PORTFOLIO_BUILDINGS.map((building) => (
              <li
                key={building.id}
                className="w-[min(88vw,20rem)] shrink-0 snap-center"
              >
                <BuildingDetailCard building={building} compact />
              </li>
            ))}
          </ul>
          <p className={cn("mt-3 text-center text-muted", VISUAL_MIN_LABEL_CLASS)}>
            Swipe to compare building attention samples
          </p>
        </div>
      </div>

      <div className="border-t border-border/65 bg-[var(--signal-sage-field)] px-5 py-3.5 sm:px-6">
        <p className={cn("leading-relaxed text-muted", VISUAL_MIN_LABEL_CLASS)}>
          Source-backed communication context for each building — human-reviewed, not scoring
          or legal prediction.
        </p>
      </div>
    </div>
  );
}
