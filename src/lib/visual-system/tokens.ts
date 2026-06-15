/**
 * StrataOS marketing visual system — semantic tokens for concept illustrations.
 *
 * Colour roles (not product UI states):
 *   input / friction  → terracotta / rust (communication pressure, unresolved signals)
 *   interpret         → amber / sand (structured interpretation in flight)
 *   destination       → sage / olive (visibility, actioned, resolved, recorded)
 *
 * Rules enforced in components:
 *   - Minimum label size: 14px (`text-sm` / VISUAL_MIN_LABEL_CLASS)
 *   - Max 5–7 labels per composed visual (see VisualFrame)
 *   - No inbox / chatbot / ticketing metaphors
 *   - Sage only for destination / actioned / resolved; terracotta only for input / friction
 *   - Mobile: simplify stages — never shrink text below 14px
 *   - Must remain legible at 67% browser zoom
 */

export const VISUAL_MIN_LABEL_CLASS = "text-sm" as const;

/** Hard cap for labels inside a single marketing visual */
export const VISUAL_MAX_LABELS = 7 as const;
export const VISUAL_RECOMMENDED_LABELS = 5 as const;

export type VisualPhase = "input" | "interpret" | "destination";

export const visualPhaseColors: Record<
  VisualPhase,
  { accent: string; field: string; border: string; ink: string }
> = {
  input: {
    accent: "var(--signal-terracotta)",
    field: "rgb(182 92 74 / 0.1)",
    border: "color-mix(in srgb, var(--signal-terracotta) 28%, var(--border))",
    ink: "var(--signal-rust)",
  },
  interpret: {
    accent: "var(--signal-amber)",
    field: "rgb(200 146 62 / 0.08)",
    border: "color-mix(in srgb, var(--signal-amber) 32%, var(--border))",
    ink: "var(--ink-soft)",
  },
  destination: {
    accent: "var(--signal-sage)",
    field: "rgb(146 163 126 / 0.18)",
    border: "color-mix(in srgb, var(--signal-sage) 38%, var(--border))",
    ink: "var(--signal-olive)",
  },
};

/** Operational timeline event tone — friction → progress → resolved */
export type TimelineEventTone = "friction" | "progress" | "resolved";

export function timelineEventToneAccent(tone: TimelineEventTone): string {
  if (tone === "friction") return "var(--signal-terracotta)";
  if (tone === "resolved") return "var(--signal-sage)";
  return "var(--signal-amber)";
}

/** Inline styles for numbered timeline nodes on light or dark panels */
export function timelineNodeStyle(accent: string, isDark: boolean) {
  if (isDark) {
    return {
      borderColor: `color-mix(in srgb, ${accent} 58%, white)`,
      backgroundColor: `color-mix(in srgb, ${accent} 26%, transparent)`,
    };
  }
  return {
    borderColor: `color-mix(in srgb, ${accent} 48%, var(--border))`,
    backgroundColor: `color-mix(in srgb, ${accent} 14%, var(--elevated))`,
  };
}

/** Five-stage operational timeline — warm → sage (no traffic-light green) */
export const timelineStageColors = [
  "var(--signal-terracotta)",
  "var(--signal-rust)",
  "var(--signal-amber)",
  "var(--signal-sage)",
  "var(--signal-olive)",
] as const;

export const trajectoryGradientStops = [
  { offset: "0%", color: "var(--signal-terracotta)" },
  { offset: "45%", color: "var(--signal-amber)" },
  { offset: "100%", color: "var(--signal-sage)" },
] as const;

/** Tailwind classes for horizontal / vertical spectrum rails */
export const TRAJECTORY_RAIL_HORIZONTAL =
  "bg-gradient-to-r from-[var(--signal-terracotta)] via-[var(--signal-amber)] to-[var(--signal-sage)]" as const;

export const TRAJECTORY_RAIL_VERTICAL =
  "bg-gradient-to-b from-[var(--signal-terracotta)]/50 via-[var(--signal-amber)]/35 to-[var(--signal-sage)]/55" as const;

export const NODE_SIZE_PX = 48;
export const NODE_SIZE_CLASS = "h-12 w-12";
export const NODE_SIZE_COMPACT_CLASS = "h-11 w-11 sm:h-12 sm:w-12";
