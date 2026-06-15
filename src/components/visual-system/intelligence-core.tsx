import { cn } from "@/lib/cn";
import { VISUAL_MIN_LABEL_CLASS, visualPhaseColors } from "@/lib/visual-system/tokens";

type IntelligenceCoreProps = {
  className?: string;
  compact?: boolean;
  /** Text labels inside the core — off by default for cleaner hero hierarchy */
  showInterpretedLabels?: boolean;
};

/**
 * StrataOS intelligence layer — explicit centre mark.
 * Interpreted structure shown as coloured dots unless labels are explicitly enabled.
 */
export function IntelligenceCore({
  className,
  compact = false,
  showInterpretedLabels = false,
}: IntelligenceCoreProps) {
  const interpret = visualPhaseColors.interpret;
  const destination = visualPhaseColors.destination;
  const dotColors = ["var(--signal-terracotta)", interpret.accent, destination.accent];

  return (
    <div
      className={cn(
        "relative mx-auto flex flex-col items-center justify-center rounded-full border-2 text-center shadow-soft",
        compact ? "h-[8.5rem] w-[8.5rem] px-3 py-3" : "h-36 w-36 px-4 py-4 lg:h-40 lg:w-40",
        className,
      )}
      style={{
        borderColor: `color-mix(in srgb, ${interpret.accent} 42%, ${destination.border})`,
        backgroundColor: `color-mix(in srgb, ${interpret.field} 55%, ${destination.field})`,
      }}
    >
      <p
        className={cn(
          "font-bold tracking-[-0.02em] text-ink",
          compact ? "text-lg" : "text-xl lg:text-2xl",
        )}
      >
        StrataOS
      </p>

      {showInterpretedLabels ? (
        <ul className={cn("mt-2 w-full space-y-1", VISUAL_MIN_LABEL_CLASS)}>
          {(["Patterns", "Issue pressure", "Trajectories"] as const).map((item, index) => (
            <li
              key={item}
              className="flex items-center justify-center gap-2 font-medium text-ink-soft"
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{
                  backgroundColor: dotColors[index],
                  opacity: index === 0 ? 0.55 : 1,
                }}
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <ul
          className="mt-3 flex items-center justify-center gap-2"
          aria-hidden="true"
        >
          {dotColors.map((color, index) => (
            <li key={index}>
              <span
                className={cn(
                  "block rounded-full",
                  compact ? "h-2 w-2" : "h-2.5 w-2.5",
                )}
                style={{
                  backgroundColor: color,
                  opacity: index === 0 ? 0.55 : 1,
                }}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
