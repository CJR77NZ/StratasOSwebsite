import { cn } from "@/lib/cn";
import { VISUAL_MIN_LABEL_CLASS } from "@/lib/visual-system/tokens";

type VisualFrameLabelProps = {
  children: string;
  isDark?: boolean;
  className?: string;
};

/**
 * In-visual caption — always ≥14px. Use instead of global `.eyebrow` (~11px) inside visuals.
 */
export function VisualFrameLabel({ children, isDark = false, className }: VisualFrameLabelProps) {
  return (
    <p
      className={cn(
        "font-medium uppercase tracking-[0.12em]",
        isDark ? "text-muted-on-dark" : "text-muted",
        VISUAL_MIN_LABEL_CLASS,
        className,
      )}
    >
      {children}
    </p>
  );
}
