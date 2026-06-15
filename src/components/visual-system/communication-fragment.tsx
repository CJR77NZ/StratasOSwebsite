import { cn } from "@/lib/cn";
import { VISUAL_MIN_LABEL_CLASS, visualPhaseColors } from "@/lib/visual-system/tokens";

type CommunicationFragmentProps = {
  /** Single short label — omit for shape-only fragment */
  label?: string;
  className?: string;
  /** Shape-only bars when no label (abstract source material, not email UI) */
  variant?: "labeled" | "abstract";
};

/**
 * Abstract communication source — a fragment of operational correspondence.
 * Never renders inbox rows, chat bubbles, or ticket chrome.
 */
export function CommunicationFragment({
  label,
  className,
  variant = label ? "labeled" : "abstract",
}: CommunicationFragmentProps) {
  const colors = visualPhaseColors.input;

  return (
    <div
      className={cn(
        "rounded-lg border px-3.5 py-3",
        VISUAL_MIN_LABEL_CLASS,
        className,
      )}
      style={{
        backgroundColor: colors.field,
        borderColor: colors.border,
      }}
    >
      {variant === "labeled" && label ? (
        <p className="font-medium text-ink-soft">{label}</p>
      ) : (
        <CommunicationFragmentBars tone="input" />
      )}
    </div>
  );
}

type BarTone = "neutral" | "input";

/** Abstract text bars — never mimics email subject lines or inbox rows */
export function CommunicationFragmentBars({
  tone = "neutral",
  className,
}: {
  tone?: BarTone;
  className?: string;
}) {
  const input = visualPhaseColors.input;

  return (
    <div className={cn("flex flex-col gap-1 sm:gap-1.5", className)} aria-hidden="true">
      <span
        className={cn(
          "block h-1 w-full rounded-full",
          tone === "neutral" ? "bg-border/80" : undefined,
        )}
        style={tone === "input" ? { backgroundColor: input.accent, opacity: 0.35 } : undefined}
      />
      <span
        className={cn(
          "block h-1 w-[78%] rounded-full",
          tone === "neutral" ? "bg-border/60" : undefined,
        )}
        style={tone === "input" ? { backgroundColor: input.accent, opacity: 0.22 } : undefined}
      />
      <span
        className={cn(
          "block h-1 w-[52%] rounded-full",
          tone === "neutral" ? "bg-border/45" : undefined,
        )}
        style={tone === "input" ? { backgroundColor: input.accent, opacity: 0.15 } : undefined}
      />
    </div>
  );
}

type CommunicationFragmentTileProps = {
  /** Terracotta signal mark on fragment — friction / extracted signal */
  signal?: boolean;
  tone?: BarTone;
  size?: "sm" | "md";
  className?: string;
};

/**
 * Compact grid tile for signal-field and layer-stack visuals.
 * Neutral tone by default; optional terracotta signal dot only for friction.
 */
export function CommunicationFragmentTile({
  signal = false,
  tone = "neutral",
  size = "md",
  className,
}: CommunicationFragmentTileProps) {
  const isSmall = size === "sm";

  return (
    <div
      className={cn(
        "relative rounded-md border border-border/55 bg-elevated/90",
        isSmall ? "h-6 w-10 px-1 py-1.5 sm:h-7 sm:w-12" : "px-2 py-2.5 sm:px-2.5 sm:py-3",
        className,
      )}
      aria-hidden="true"
    >
      <CommunicationFragmentBars tone={tone} className={isSmall ? "gap-0.5" : undefined} />
      {signal ? (
        <span
          className={cn(
            "absolute rounded-full border-2 border-elevated",
            isSmall ? "-right-0.5 -top-0.5 h-2 w-2" : "-right-1 -top-1 h-2.5 w-2.5",
          )}
          style={{ backgroundColor: "var(--signal-terracotta)" }}
        />
      ) : null}
    </div>
  );
}

type CommunicationFragmentGridProps = {
  count?: number;
  /** Indices that show a terracotta signal dot */
  signalIndices?: number[];
  columns?: 3 | 5;
  size?: "sm" | "md";
  className?: string;
};

export function CommunicationFragmentGrid({
  count = 9,
  signalIndices = [],
  columns = 3,
  size = "md",
  className,
}: CommunicationFragmentGridProps) {
  return (
    <ul
      className={cn(
        "grid gap-2 sm:gap-2.5",
        columns === 3 ? "grid-cols-3" : "grid-cols-5",
        className,
      )}
    >
      {Array.from({ length: count }, (_, index) => (
        <li key={index}>
          <CommunicationFragmentTile
            signal={signalIndices.includes(index)}
            size={size}
          />
        </li>
      ))}
    </ul>
  );
}

type CommunicationFragmentGroupProps = {
  labels: string[];
  className?: string;
  /** On mobile: single column instead of shrinking a grid */
  stackOnMobile?: boolean;
};

export function CommunicationFragmentGroup({
  labels,
  className,
  stackOnMobile = true,
}: CommunicationFragmentGroupProps) {
  return (
    <ul
      className={cn(
        "flex flex-col gap-2",
        !stackOnMobile && "sm:grid sm:grid-cols-2 sm:gap-2",
        stackOnMobile && "max-sm:gap-2.5",
        className,
      )}
    >
      {labels.map((label) => (
        <li key={label}>
          <CommunicationFragment label={label} variant="labeled" />
        </li>
      ))}
    </ul>
  );
}
