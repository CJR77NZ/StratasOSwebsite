import { cn } from "@/lib/cn";
import { VISUAL_MIN_LABEL_CLASS, visualPhaseColors } from "@/lib/visual-system/tokens";

type DestinationStateProps = {
  label: string;
  /** Primary output — larger emphasis */
  primary?: boolean;
  className?: string;
};

/**
 * Structured destination / actioned state — sage palette only.
 */
export function DestinationState({ label, primary = false, className }: DestinationStateProps) {
  const colors = visualPhaseColors.destination;

  return (
    <div
      className={cn(
        "rounded-lg border px-3.5 py-3 font-semibold",
        VISUAL_MIN_LABEL_CLASS,
        primary ? "text-base shadow-soft sm:text-lg" : "text-sm sm:text-base",
        primary ? "text-ink" : "text-ink-soft",
        className,
      )}
      style={{
        backgroundColor: primary ? "var(--elevated)" : "color-mix(in srgb, var(--elevated) 88%, transparent)",
        borderColor: primary
          ? `color-mix(in srgb, ${colors.accent} 55%, var(--border))`
          : colors.border,
      }}
    >
      <span className="flex items-center gap-2.5">
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: primary ? colors.accent : "var(--signal-olive)" }}
          aria-hidden="true"
        />
        {label}
      </span>
    </div>
  );
}

type DestinationPanelProps = {
  title: string;
  items: Array<{ label: string; primary?: boolean }>;
  className?: string;
};

/**
 * Actionable visibility column — typically 3 destination labels max.
 */
export function DestinationPanel({ title, items, className }: DestinationPanelProps) {
  const colors = visualPhaseColors.destination;

  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border p-4 sm:p-5",
        VISUAL_MIN_LABEL_CLASS,
        className,
      )}
      style={{
        backgroundColor: colors.field,
        borderColor: colors.border,
      }}
    >
      <p className="text-lg font-semibold sm:text-xl" style={{ color: colors.ink }}>
        {title}
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((item) => (
          <li key={item.label}>
            <DestinationState label={item.label} primary={item.primary} />
          </li>
        ))}
      </ul>
    </div>
  );
}

type TransformationBannerProps = {
  text: string;
  className?: string;
};

/** Central transformation line — sage field, single label */
export function TransformationBanner({ text, className }: TransformationBannerProps) {
  return (
    <p
      className={cn(
        "rounded-xl border px-4 py-3.5 text-center font-semibold text-ink sm:text-lg",
        VISUAL_MIN_LABEL_CLASS,
        className,
      )}
      style={{
        backgroundColor: visualPhaseColors.destination.field,
        borderColor: visualPhaseColors.destination.border,
      }}
    >
      {text}
    </p>
  );
}

type DestinationFieldProps = {
  children: React.ReactNode;
  className?: string;
};

/** Sage destination panel — wraps actioned / visibility outputs (not a dashboard card) */
export function DestinationField({ children, className }: DestinationFieldProps) {
  const colors = visualPhaseColors.destination;

  return (
    <div
      className={cn(
        "flex flex-col justify-center rounded-xl border p-4 sm:p-5",
        className,
      )}
      style={{
        backgroundColor: colors.field,
        borderColor: colors.border,
      }}
    >
      {children}
    </div>
  );
}
