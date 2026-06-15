import { cn } from "@/lib/cn";
import { VISUAL_MIN_LABEL_CLASS } from "@/lib/visual-system/tokens";

type SignalMarkTone = "extracted" | "cluster" | "watch";

const toneStyles: Record<
  SignalMarkTone,
  { dot: string; ring: string; label: string; fill: string }
> = {
  extracted: {
    dot: "bg-[var(--signal-rust)]",
    ring: "border-[var(--signal-rust)]/35",
    label: "text-ink-soft",
    fill: "var(--signal-terracotta)",
  },
  cluster: {
    dot: "bg-[var(--signal-amber)]",
    ring: "border-[var(--signal-amber)]/40",
    label: "text-ink-soft",
    fill: "var(--signal-amber)",
  },
  watch: {
    dot: "bg-[var(--signal-sand)]",
    ring: "border-[var(--signal-sand)]/40",
    label: "text-ink-soft",
    fill: "var(--signal-sand)",
  },
};

type SignalDotProps = {
  tone?: SignalMarkTone;
  /** Concentric emphasis ring — clustering / pressure, not an alert badge */
  emphasized?: boolean;
  size?: "sm" | "md";
  className?: string;
};

/**
 * Bare extracted signal dot — terracotta for friction, amber for interpret phase.
 * Use SignalDotRow when labels would exceed the visual budget.
 */
export function SignalDot({
  tone = "extracted",
  emphasized = false,
  size = "md",
  className,
}: SignalDotProps) {
  const styles = toneStyles[tone];
  const dim = size === "sm" ? "h-2.5 w-2.5" : "h-3 w-3";

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full",
        dim,
        emphasized && "ring-2",
        emphasized && styles.ring,
        className,
      )}
      style={{ backgroundColor: styles.fill }}
      aria-hidden="true"
    />
  );
}

type SignalDotRowProps = {
  count?: number;
  tone?: SignalMarkTone;
  emphasized?: boolean;
  size?: "sm" | "md";
  className?: string;
};

export function SignalDotRow({
  count = 3,
  tone = "extracted",
  emphasized = true,
  size = "md",
  className,
}: SignalDotRowProps) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2.5", className)} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <li key={i}>
          <SignalDot tone={tone} emphasized={emphasized} size={size} />
        </li>
      ))}
    </ul>
  );
}

type SignalMarkProps = {
  label?: string;
  tone?: SignalMarkTone;
  className?: string;
  /** Show concentric emphasis ring (pressure / clustering) */
  emphasized?: boolean;
};

/**
 * Extracted risk signal — dot or ring mark, not a dashboard badge or alert icon.
 */
export function SignalMark({
  label,
  tone = "extracted",
  className,
  emphasized = false,
}: SignalMarkProps) {
  const styles = toneStyles[tone];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg border bg-elevated/90 px-3 py-2",
        VISUAL_MIN_LABEL_CLASS,
        emphasized && "ring-2 ring-offset-1",
        emphasized && styles.ring,
        !emphasized && "border-border/55",
        className,
      )}
    >
      <SignalDot tone={tone} emphasized={emphasized} />
      {label ? (
        <span className={cn("font-semibold", styles.label)}>{label}</span>
      ) : null}
    </div>
  );
}

type SignalMarkRowProps = {
  labels: string[];
  tone?: SignalMarkTone;
  className?: string;
};

export function SignalMarkRow({ labels, tone = "extracted", className }: SignalMarkRowProps) {
  return (
    <ul className={cn("flex flex-col gap-2", className)}>
      {labels.map((label) => (
        <li key={label}>
          <SignalMark label={label} tone={tone} />
        </li>
      ))}
    </ul>
  );
}

type ResearchSignalMarkProps = {
  /** 1-based index */
  step: number;
  label: string;
  /** Accent for numbered badge — terracotta / amber / sage by finding phase */
  accent?: string;
  className?: string;
};

/**
 * Numbered research finding mark — white paper / LinkedIn / research visuals.
 * Not a legal prediction or score; one label per mark.
 */
export function ResearchSignalMark({
  step,
  label,
  accent = "var(--signal-terracotta)",
  className,
}: ResearchSignalMarkProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-xl border border-border/45 bg-elevated/95 px-4 py-3.5 sm:px-5 sm:py-4",
        VISUAL_MIN_LABEL_CLASS,
        className,
      )}
    >
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base font-bold"
        style={{
          backgroundColor: `color-mix(in srgb, ${accent} 20%, var(--elevated))`,
          color: "var(--ink-soft)",
        }}
      >
        {step}
      </span>
      <span className="text-base font-semibold text-ink sm:text-lg">{label}</span>
    </div>
  );
}
