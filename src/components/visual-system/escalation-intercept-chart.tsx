import { cn } from "@/lib/cn";
import { VISUAL_MIN_LABEL_CLASS } from "@/lib/visual-system/tokens";

export const INTERVENTION_OUTPUTS = [
  "Buildings needing attention",
  "Recommended next action",
  "Manager-reviewed draft reply",
  "Defensible issue record",
] as const;

type EscalationInterceptChartProps = {
  className?: string;
  compact?: boolean;
  /** Full output chips — mobile only by default */
  showOutputLabels?: boolean;
};

/**
 * Rising escalation trajectory intercepted before an expensive dispute endpoint.
 */
export function EscalationInterceptChart({
  className,
  compact = false,
  showOutputLabels = false,
}: EscalationInterceptChartProps) {
  const intercept = { x: 248, y: 92 };
  const dispute = { x: 352, y: 36 };

  return (
    <div className={cn("relative w-full", className)}>
      <div
        className={cn(
          "relative w-full",
          compact ? "aspect-[360/200]" : "aspect-[360/220] min-h-[11rem] lg:min-h-[12.5rem]",
        )}
      >
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 360 220"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <path
            d="M 24 188 C 80 176, 130 150, 170 118 S 220 100, 248 92"
            fill="none"
            stroke="var(--signal-amber)"
            strokeWidth="2.25"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d="M 248 92 C 285 72, 320 52, 352 36"
            fill="none"
            stroke="var(--signal-rust)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="5 5"
            opacity="0.38"
          />
          <circle cx={intercept.x} cy={intercept.y} r="9" fill="var(--signal-sage)" opacity="0.92" />
          <circle
            cx={intercept.x}
            cy={intercept.y}
            r="14"
            fill="none"
            stroke="var(--signal-sage)"
            strokeWidth="2"
            opacity="0.45"
          />
          <path
            d="M 248 92 L 210 148 M 248 92 L 270 148 M 248 92 L 330 148"
            fill="none"
            stroke="var(--signal-sage)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.55"
          />
          <circle cx={dispute.x} cy={dispute.y} r="5.5" fill="var(--signal-rust)" opacity="0.42" />
          <circle
            cx={dispute.x}
            cy={dispute.y}
            r="10"
            fill="none"
            stroke="var(--signal-rust)"
            strokeWidth="1.5"
            opacity="0.28"
          />
          {showOutputLabels
            ? null
            : INTERVENTION_OUTPUTS.map((_, index) => {
                const x = [210, 270, 210, 330][index];
                return (
                  <circle
                    key={index}
                    cx={x}
                    cy={148}
                    r="4"
                    fill="var(--signal-sage)"
                    opacity="0.7"
                  />
                );
              })}
        </svg>

        <span
          className={cn(
            "pointer-events-none absolute font-medium text-muted",
            VISUAL_MIN_LABEL_CLASS,
            compact ? "right-[4%] top-[6%]" : "right-[3%] top-[5%]",
          )}
        >
          Expensive dispute
        </span>
        <span
          className={cn(
            "pointer-events-none absolute font-semibold text-[var(--signal-olive)]",
            VISUAL_MIN_LABEL_CLASS,
            compact ? "left-[58%] top-[34%]" : "left-[62%] top-[33%]",
          )}
        >
          Earlier intervention
        </span>
      </div>

      {showOutputLabels ? (
        <ul
          className={cn(
            "mt-3 grid grid-cols-2 gap-2",
            VISUAL_MIN_LABEL_CLASS,
          )}
        >
          {INTERVENTION_OUTPUTS.map((label) => (
            <li key={label}>
              <span className="block rounded-lg border border-[var(--signal-sage)]/30 bg-[var(--signal-sage-field)]/60 px-2.5 py-2 font-medium leading-snug text-ink-soft">
                {label}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
