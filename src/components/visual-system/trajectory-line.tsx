import { cn } from "@/lib/cn";
import { TrajectoryPath, VisualSvgRoot } from "@/lib/visual-system/svg-helpers";

type TrajectoryLineProps = {
  direction?: "horizontal" | "vertical";
  className?: string;
  idPrefix?: string;
  /** Dashed line for evidence / optional paths */
  dashed?: boolean;
};

/**
 * Spectrum trajectory connecting visual phases (pressure → interpretation → visibility).
 */
export function TrajectoryLine({
  direction = "horizontal",
  className,
  idPrefix = "vs-traj",
  dashed = false,
}: TrajectoryLineProps) {
  const isHorizontal = direction === "horizontal";

  return (
    <VisualSvgRoot
      idPrefix={idPrefix}
      viewBox={isHorizontal ? "0 0 120 16" : "0 0 16 120"}
      className={cn(
        isHorizontal ? "h-4 w-full min-w-[3rem]" : "h-full min-h-[3rem] w-4",
        className,
      )}
      preserveAspectRatio="none"
    >
      <TrajectoryPath
        idPrefix={idPrefix}
        d={isHorizontal ? "M0 8 H112" : "M8 0 V112"}
        dashed={dashed}
      />
    </VisualSvgRoot>
  );
}

type TrajectoryConnectorProps = {
  className?: string;
  /** CSS-only arrow for flex/grid gaps between columns */
  variant?: "arrow" | "bar";
};

/** Lightweight flex/grid connector — defers to SVG trajectory for full spectrum paths */
export function TrajectoryConnector({ className, variant = "arrow" }: TrajectoryConnectorProps) {
  if (variant === "bar") {
    return (
      <div
        className={cn(
          "h-0.5 flex-1 rounded-full bg-gradient-to-r from-[var(--signal-terracotta)]/40 via-[var(--signal-amber)]/30 to-[var(--signal-sage)]/50",
          className,
        )}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={cn("flex shrink-0 items-center justify-center text-muted", className)}
      aria-hidden="true"
    >
      <svg width="32" height="16" viewBox="0 0 32 16" fill="none">
        <path
          d="M0 8h26m0 0-6-5m6 5-6 5"
          stroke="url(#vs-traj-inline)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.45"
        />
        <defs>
          <linearGradient id="vs-traj-inline" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--signal-terracotta)" />
            <stop offset="50%" stopColor="var(--signal-amber)" />
            <stop offset="100%" stopColor="var(--signal-sage)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

type TrajectoryCurveGlyphProps = {
  className?: string;
};

/** Curved interpret-phase path — issue trajectory / structure layers */
export function TrajectoryCurveGlyph({ className }: TrajectoryCurveGlyphProps) {
  return (
    <svg
      className={cn("h-4 w-16 shrink-0 opacity-50 sm:w-20", className)}
      viewBox="0 0 80 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 12 Q28 4 52 8 T76 4"
        stroke="var(--signal-amber)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M72 4 L76 4 M76 4 L74 2 M76 4 L74 6"
        stroke="var(--signal-amber)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

type TrajectoryGradientRailProps = {
  orientation?: "horizontal" | "vertical";
  className?: string;
};

/** Spectrum rail behind timeline or layer nodes */
export function TrajectoryGradientRail({
  orientation = "horizontal",
  className,
}: TrajectoryGradientRailProps) {
  const isHorizontal = orientation === "horizontal";

  return (
    <div
      className={cn(
        "pointer-events-none absolute opacity-45",
        isHorizontal
          ? "inset-x-[3%] top-6 h-0.5 -translate-y-1/2 bg-gradient-to-r from-[var(--signal-terracotta)] via-[var(--signal-amber)] to-[var(--signal-sage)]"
          : "bottom-3 left-[1.375rem] top-3 w-0.5 bg-gradient-to-b from-[var(--signal-terracotta)]/50 via-[var(--signal-amber)]/35 to-[var(--signal-sage)]/55",
        className,
      )}
      aria-hidden="true"
    />
  );
}
