import { cn } from "@/lib/cn";
import { insightGroundedCopy } from "@/lib/insight-grounded-copy";
import { sourceBackedIntelligenceCopy } from "@/lib/source-backed-intelligence-copy";

type InsightGroundedProseProps = {
  className?: string;
  showClosing?: boolean;
};

export function InsightGroundedProse({
  className,
  showClosing = true,
}: InsightGroundedProseProps) {
  return (
    <div className={cn("max-w-2xl space-y-5", className)}>
      <ul className="space-y-2.5 text-sm leading-relaxed text-muted">
        {insightGroundedCopy.points.map((point) => (
          <li key={point} className="flex gap-3 border-l border-border pl-4">
            {point}
          </li>
        ))}
      </ul>
      {showClosing ? (
        <p className="text-sm font-medium leading-relaxed text-ink">
          {sourceBackedIntelligenceCopy.closing}
        </p>
      ) : null}
    </div>
  );
}
