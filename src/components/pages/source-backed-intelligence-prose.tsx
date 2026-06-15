import { cn } from "@/lib/cn";
import { sourceBackedIntelligenceCopy } from "@/lib/source-backed-intelligence-copy";

type SourceBackedIntelligenceProseProps = {
  className?: string;
  maxWidth?: "xl" | "2xl";
};

export function SourceBackedIntelligenceProse({
  className,
  maxWidth = "2xl",
}: SourceBackedIntelligenceProseProps) {
  const { lead, clarityIntro, clarityPoints, closing } = sourceBackedIntelligenceCopy;

  return (
    <div
      className={cn(
        "space-y-5",
        maxWidth === "xl" ? "max-w-xl" : "max-w-2xl",
        className,
      )}
    >
      <p className="section-lead">{lead}</p>
      <p className="text-sm leading-relaxed text-muted">{clarityIntro}</p>
      <ul className="space-y-2.5 text-sm leading-relaxed text-muted">
        {clarityPoints.map((point) => (
          <li key={point} className="flex gap-3 border-l border-border pl-4">
            {point}
          </li>
        ))}
      </ul>
      <p className="text-sm font-medium leading-relaxed text-ink">{closing}</p>
    </div>
  );
}
