import { cn } from "@/lib/cn";
import { VISUAL_MIN_LABEL_CLASS } from "@/lib/visual-system/tokens";

type SignalConvergenceBridgeProps = {
  className?: string;
  orientation?: "horizontal" | "vertical";
};

const DOT_ANCHORS_H = [
  { x: 12, y: 28 },
  { x: 8, y: 52 },
  { x: 18, y: 72 },
  { x: 10, y: 92 },
  { x: 22, y: 118 },
  { x: 14, y: 148 },
];

const DOT_ANCHORS_V = [
  { x: 28, y: 12 },
  { x: 52, y: 8 },
  { x: 72, y: 18 },
  { x: 92, y: 10 },
];

/** Detached terracotta signals with thin converging lines toward StrataOS. */
export function SignalConvergenceBridge({
  className,
  orientation = "horizontal",
}: SignalConvergenceBridgeProps) {
  const isHorizontal = orientation === "horizontal";
  const anchors = isHorizontal ? DOT_ANCHORS_H : DOT_ANCHORS_V;
  const target = isHorizontal ? { x: 108, y: 88 } : { x: 88, y: 108 };

  return (
    <div className={cn("relative w-full", className)} aria-hidden="true">
      <svg
        className={cn("w-full", isHorizontal ? "h-[11rem] lg:h-[12.5rem]" : "h-28")}
        viewBox={isHorizontal ? "0 0 120 168" : "0 0 120 120"}
        preserveAspectRatio="xMidYMid meet"
      >
        {anchors.map((anchor, index) => (
          <line
            key={index}
            x1={anchor.x}
            y1={anchor.y}
            x2={target.x}
            y2={target.y}
            stroke="var(--signal-terracotta)"
            strokeWidth="1"
            strokeOpacity="0.35"
            strokeDasharray="2 3"
          />
        ))}
        {anchors.map((anchor, index) => (
          <circle
            key={`dot-${index}`}
            cx={anchor.x}
            cy={anchor.y}
            r="3.5"
            fill="var(--signal-terracotta)"
            opacity={0.55 + (index % 3) * 0.12}
          />
        ))}
        <circle cx={target.x} cy={target.y} r="5" fill="var(--signal-amber)" opacity="0.45" />
      </svg>
    </div>
  );
}

type SignalConvergenceStageProps = {
  title?: string;
  orientation?: "horizontal" | "vertical";
  className?: string;
};

/** Convergence graphic with an optional single zone label beneath. */
export function SignalConvergenceStage({
  title,
  orientation = "horizontal",
  className,
}: SignalConvergenceStageProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <SignalConvergenceBridge orientation={orientation} />
      {title ? (
        <p
          className={cn(
            "mt-2 text-center font-semibold text-ink md:mt-1 md:text-left",
            VISUAL_MIN_LABEL_CLASS,
          )}
        >
          {title}
        </p>
      ) : null}
    </div>
  );
}
