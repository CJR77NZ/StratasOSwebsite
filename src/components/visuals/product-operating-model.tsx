import { VisualFrameLabel } from "@/components/visual-system";
import { cn } from "@/lib/cn";

const lanes = [
  {
    id: "see",
    label: "See risky buildings",
    accent: "var(--signal-terracotta)",
    field: "rgb(182 92 74 / 0.08)",
    items: ["Buildings needing attention"],
  },
  {
    id: "why",
    label: "Understand why",
    accent: "var(--signal-amber)",
    field: "rgb(200 146 62 / 0.08)",
    items: ["Why risk is building"],
  },
  {
    id: "act",
    label: "Act with next steps",
    accent: "var(--signal-sand)",
    field: "rgb(217 183 122 / 0.1)",
    items: ["Recommended next action"],
  },
  {
    id: "respond",
    label: "Respond clearly",
    accent: "var(--signal-olive)",
    field: "rgb(146 163 126 / 0.1)",
    items: ["Manager-reviewed draft reply"],
  },
  {
    id: "record",
    label: "Preserve the record",
    accent: "var(--signal-sage)",
    field: "rgb(146 163 126 / 0.16)",
    items: ["Defensible issue record"],
  },
];

export function ProductOperatingModel() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border/55 bg-elevated shadow-panel">
      <div className="border-b border-border/65 bg-elevated px-5 py-4 sm:px-7 sm:py-5">
        <VisualFrameLabel className="mb-2">Operating model</VisualFrameLabel>
        <div
          className="flex flex-wrap items-center gap-2 text-sm font-medium text-ink-soft sm:text-base"
          aria-hidden="true"
        >
          {[
            "Communications",
            "Risk signals",
            "Building attention",
            "Recommended next action",
            "Draft reply",
            "Issue record",
          ].map((step, i, arr) => (
            <span key={step} className="flex items-center gap-2">
              <span className="rounded-md border border-border/60 bg-elevated/90 px-3 py-1.5">
                {step}
              </span>
              {i < arr.length - 1 ? <span className="text-muted">→</span> : null}
            </span>
          ))}
        </div>
      </div>

      <div className="divide-y divide-border/50">
        {lanes.map((lane) => (
          <div
            key={lane.id}
            className="px-5 py-5 sm:px-7 sm:py-6"
            style={{ backgroundColor: lane.field }}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex shrink-0 items-center gap-3 sm:w-44">
                <span
                  className="h-1 w-8 rounded-full"
                  style={{ backgroundColor: lane.accent }}
                  aria-hidden="true"
                />
                <p
                  className="text-sm font-bold uppercase tracking-wide sm:text-base"
                  style={{ color: lane.accent }}
                >
                  {lane.label}
                </p>
              </div>
              <ul
                className={cn(
                  "flex flex-1 flex-wrap gap-2",
                  lane.items.length === 1 ? "sm:justify-start" : "",
                )}
              >
                {lane.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border/55 bg-elevated/95 px-4 py-2.5 text-sm font-semibold text-ink sm:text-base"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
