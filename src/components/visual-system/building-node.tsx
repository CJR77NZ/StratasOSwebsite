import { cn } from "@/lib/cn";
import { PressureRing } from "@/components/visual-system/pressure-ring";
import { VISUAL_MIN_LABEL_CLASS } from "@/lib/visual-system/tokens";

export type BuildingGlyphVariant =
  | "quiet"
  | "neutral"
  | "pressure"
  | "action"
  | "record";

type BuildingGlyphProps = {
  variant?: BuildingGlyphVariant;
  className?: string;
};

/**
 * Minimal building glyph — portfolio map nodes, not property listing cards.
 * Terracotta = pressure; sage = actioned / recorded; neutral = interpret phase.
 */
export function BuildingGlyph({ variant = "neutral", className }: BuildingGlyphProps) {
  const stroke =
    variant === "quiet"
      ? "var(--border)"
      : variant === "pressure"
        ? "var(--signal-terracotta)"
        : variant === "action" || variant === "record"
          ? "var(--signal-sage)"
          : "var(--signal-amber)";

  const fill =
    variant === "record" ? "var(--signal-olive)" : variant === "action" ? "var(--signal-sage)" : stroke;

  const opacity =
    variant === "quiet" ? 0.45 : variant === "action" ? 0.85 : variant === "record" ? 1 : 0.75;

  return (
    <svg
      width="28"
      height="32"
      viewBox="0 0 28 32"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <path
        d="M4 12 14 4l10 8v16H4V12Z"
        fill="none"
        stroke={stroke}
        strokeWidth="1.75"
        strokeLinejoin="round"
        opacity={opacity}
      />
      {(variant === "neutral" || variant === "pressure") && (
        <rect x="11" y="18" width="6" height="10" rx="0.5" fill={fill} opacity={0.35} />
      )}
    </svg>
  );
}

type BuildingNodeProps = {
  label: string;
  sublabel?: string;
  /** Interpretation-phase accent only — not destination sage */
  phase?: "neutral" | "pressure";
  className?: string;
};

/**
 * Portfolio building node — simple block form, not a property listing card.
 */
export function BuildingNode({
  label,
  sublabel,
  phase = "neutral",
  className,
}: BuildingNodeProps) {
  const isPressure = phase === "pressure";

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl border bg-elevated/95 px-3.5 py-3",
        VISUAL_MIN_LABEL_CLASS,
        className,
      )}
      style={{
        borderColor: isPressure
          ? "color-mix(in srgb, var(--signal-terracotta) 30%, var(--border))"
          : "var(--border)",
        backgroundColor: isPressure ? "rgb(182 92 74 / 0.06)" : undefined,
      }}
    >
      <BuildingGlyph variant={isPressure ? "pressure" : "neutral"} />
      <div className="min-w-0">
        <p className="truncate font-semibold text-ink">{label}</p>
        {sublabel ? (
          <p className="mt-0.5 truncate text-muted">{sublabel}</p>
        ) : null}
      </div>
    </div>
  );
}

type BuildingNodeListProps = {
  items: Array<{ label: string; sublabel?: string; phase?: "neutral" | "pressure" }>;
  className?: string;
};

export function BuildingNodeList({ items, className }: BuildingNodeListProps) {
  return (
    <ul className={cn("flex flex-col gap-2", className)}>
      {items.map((item) => (
        <li key={item.label}>
          <BuildingNode {...item} />
        </li>
      ))}
    </ul>
  );
}

export type PortfolioMapNodeState =
  | "quiet"
  | "emerging"
  | "support"
  | "action"
  | "record";

type PortfolioMapNodeProps = {
  state: PortfolioMapNodeState;
  className?: string;
};

/**
 * Single cell in the portfolio pressure map — composes BuildingGlyph and PressureRing.
 */
export function PortfolioMapNode({ state, className }: PortfolioMapNodeProps) {
  const cell = "flex h-14 w-14 items-center justify-center";

  switch (state) {
    case "quiet":
      return (
        <div
          className={cn(cell, "rounded-lg border border-border/50 bg-surface/80", className)}
        >
          <BuildingGlyph variant="quiet" className="opacity-100" />
        </div>
      );
    case "emerging":
      return (
        <div className={cn(cell, className)}>
          <PressureRing size="sm" intensity="moderate" />
        </div>
      );
    case "support":
      return (
        <div className={cn(cell, className)}>
          <PressureRing size="sm" intensity="elevated" />
        </div>
      );
    case "action":
      return (
        <div className={cn("relative", cell, className)} aria-hidden="true">
          <BuildingGlyph variant="action" />
          <svg
            className="absolute -right-1 top-1 h-8 w-8"
            viewBox="0 0 32 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 12 Q12 4 22 8"
              stroke="var(--signal-amber)"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>
        </div>
      );
    case "record":
      return (
        <div
          className={cn(cell, "rounded-xl border-2", className)}
          style={{
            borderColor: "color-mix(in srgb, var(--signal-sage) 45%, var(--border))",
            backgroundColor: "rgb(146 163 126 / 0.16)",
          }}
          aria-hidden="true"
        >
          <BuildingGlyph variant="record" />
        </div>
      );
    default:
      return null;
  }
}
