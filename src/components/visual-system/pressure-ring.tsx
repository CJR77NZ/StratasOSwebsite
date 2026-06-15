import { cn } from "@/lib/cn";
import { VISUAL_MIN_LABEL_CLASS } from "@/lib/visual-system/tokens";

type PressureIntensity = "moderate" | "elevated";

type PressureRingProps = {
  /** Optional centre label (building or manager context) */
  label?: string;
  intensity?: PressureIntensity;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeMap = {
  sm: { outer: 56, stroke: 1.5, rings: 2 },
  md: { outer: 72, stroke: 1.75, rings: 3 },
  lg: { outer: 88, stroke: 2, rings: 3 },
} as const;

/**
 * Concentric pressure rings — building or portfolio load, not a score gauge.
 */
export function PressureRing({
  label,
  intensity = "moderate",
  size = "md",
  className,
}: PressureRingProps) {
  const dims = sizeMap[size];
  const centre = dims.outer / 2;
  const accent =
    intensity === "elevated" ? "var(--signal-terracotta)" : "var(--signal-amber)";
  const opacities = intensity === "elevated" ? [0.45, 0.28, 0.16] : [0.32, 0.2, 0.12];

  return (
    <div
      className={cn("inline-flex flex-col items-center gap-2", VISUAL_MIN_LABEL_CLASS, className)}
    >
      <svg
        width={dims.outer}
        height={dims.outer}
        viewBox={`0 0 ${dims.outer} ${dims.outer}`}
        aria-hidden={label ? undefined : true}
        role={label ? "img" : undefined}
        aria-label={label ? `${label} — operational pressure` : undefined}
      >
        {opacities.slice(0, dims.rings).map((opacity, index) => {
          const inset = (index + 1) * (dims.outer / (dims.rings * 2 + 2));
          const r = centre - inset;
          return (
            <circle
              key={index}
              cx={centre}
              cy={centre}
              r={r}
              fill="none"
              stroke={accent}
              strokeWidth={dims.stroke}
              opacity={opacity}
            />
          );
        })}
        <circle
          cx={centre}
          cy={centre}
          r={centre * 0.18}
          fill={accent}
          opacity={0.55}
        />
      </svg>
      {label ? (
        <span className="max-w-[8rem] text-center font-semibold text-ink-soft">{label}</span>
      ) : null}
    </div>
  );
}
