import { cn } from "@/lib/cn";
import {
  VISUAL_MAX_LABELS,
  VISUAL_MIN_LABEL_CLASS,
} from "@/lib/visual-system/tokens";

type VisualFrameProps = {
  children: React.ReactNode;
  className?: string;
  /** Enforce label budget in development */
  labelCount?: number;
  /** When true, children stack vertically on small viewports instead of scaling down */
  stackOnMobile?: boolean;
  title?: string;
};

/**
 * Root wrapper for marketing concept illustrations.
 *
 * Applies minimum typography (14px), optional mobile stack behaviour,
 * and dev-time label budget warnings (max 7 labels per visual).
 */
export function VisualFrame({
  children,
  className,
  labelCount,
  stackOnMobile = true,
  title,
}: VisualFrameProps) {
  if (process.env.NODE_ENV === "development" && labelCount !== undefined) {
    if (labelCount > VISUAL_MAX_LABELS) {
      console.warn(
        `[VisualFrame] ${labelCount} labels exceeds max ${VISUAL_MAX_LABELS}. Simplify the visual.`,
      );
    }
  }

  return (
    <div
      className={cn(
        VISUAL_MIN_LABEL_CLASS,
        stackOnMobile && "[&_.vs-stack-on-mobile]:flex [&_.vs-stack-on-mobile]:flex-col [&_.vs-stack-on-mobile]:gap-4",
        "max-md:[&_.vs-hide-on-mobile]:hidden",
        className,
      )}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      aria-label={title}
    >
      {children}
    </div>
  );
}
