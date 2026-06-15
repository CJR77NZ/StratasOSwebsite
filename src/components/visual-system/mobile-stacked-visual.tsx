import { cn } from "@/lib/cn";
import { TRAJECTORY_RAIL_VERTICAL, VISUAL_MIN_LABEL_CLASS } from "@/lib/visual-system/tokens";

type VisualStageLabelProps = {
  children: string;
  isDark?: boolean;
  className?: string;
};

/** Stage heading inside marketing visuals — always ≥14px */
export function VisualStageLabel({ children, isDark = false, className }: VisualStageLabelProps) {
  return (
    <p
      className={cn(
        "text-base font-semibold sm:text-lg",
        isDark ? "text-on-dark" : "text-ink",
        VISUAL_MIN_LABEL_CLASS,
        className,
      )}
    >
      {children}
    </p>
  );
}

type MobileStackedVisualProps = {
  children: React.ReactNode;
  className?: string;
  /** Tailwind visibility class — e.g. "md:hidden" */
  visibleClassName?: string;
  railClassName?: string;
};

/**
 * Vertical stage stack for mobile — simplifies layout instead of shrinking desktop columns.
 * Children should be MobileStackStage items inside the inner list (valid HTML — rail sits outside ol).
 */
export function MobileStackedVisual({
  children,
  className,
  visibleClassName = "md:hidden",
  railClassName,
}: MobileStackedVisualProps) {
  return (
    <div className={cn("relative", visibleClassName, VISUAL_MIN_LABEL_CLASS, className)}>
      <span
        className={cn(
          "pointer-events-none absolute bottom-3 left-[1.375rem] top-3 w-0.5",
          TRAJECTORY_RAIL_VERTICAL,
          railClassName,
        )}
        aria-hidden="true"
      />
      <ol className="relative space-y-5">{children}</ol>
    </div>
  );
}

type MobileStackStageProps = {
  children: React.ReactNode;
  /** 1-based step number shown in node, or custom node content */
  step?: number | React.ReactNode;
  /** Dot colour on rail — terracotta friction, sage destination */
  dotTone?: "neutral" | "friction" | "interpret" | "destination";
  className?: string;
  contentClassName?: string;
};

const dotToneFill: Record<NonNullable<MobileStackStageProps["dotTone"]>, string | undefined> = {
  neutral: undefined,
  friction: "var(--signal-terracotta)",
  interpret: "var(--signal-amber)",
  destination: "var(--signal-sage)",
};

/**
 * Single stage in a mobile stacked visual — numbered or tinted rail dot + content.
 */
export function MobileStackStage({
  children,
  step,
  dotTone = "neutral",
  className,
  contentClassName,
}: MobileStackStageProps) {
  const fill = dotToneFill[dotTone];
  const isNumber = typeof step === "number";

  return (
    <li className={cn("relative pl-10 sm:pl-12", className)}>
      {step !== undefined ? (
        isNumber ? (
          <span
            className="absolute left-2.5 top-0.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-elevated text-sm font-semibold"
            style={
              fill
                ? { backgroundColor: fill, borderColor: "var(--elevated)" }
                : { backgroundColor: "var(--muted-surface)" }
            }
          >
            {step}
          </span>
        ) : (
          <span className="absolute left-2.5 top-1.5">{step}</span>
        )
      ) : (
        <span
          className="absolute left-2.5 top-1.5 h-3 w-3 rounded-full border-2 border-elevated"
          style={fill ? { backgroundColor: fill } : { backgroundColor: "var(--border)" }}
          aria-hidden="true"
        />
      )}
      <div className={contentClassName}>{children}</div>
    </li>
  );
}
