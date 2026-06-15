/** Shared signal-spectrum tokens for charts and progression visuals */
export const signalChartColors = [
  "var(--signal-terracotta)",
  "var(--signal-rust)",
  "var(--signal-amber)",
  "var(--signal-sand)",
  "var(--signal-sage)",
  "var(--signal-olive)",
  "var(--signal-teal-sage)",
  "var(--signal-terracotta)",
  "var(--signal-amber)",
  "var(--signal-sage)",
] as const;

export const findingChartColors = [
  ["var(--signal-terracotta)", "var(--signal-rust)", "var(--signal-amber)", "var(--signal-terracotta)", "var(--signal-rust)", "var(--signal-amber)"],
  ["var(--signal-amber)", "var(--signal-sand)", "var(--signal-amber)", "var(--signal-rust)", "var(--signal-amber)", "var(--signal-sand)"],
  ["var(--signal-sage)", "var(--signal-olive)", "var(--signal-teal-sage)", "var(--signal-sage)", "var(--signal-olive)", "var(--signal-teal-sage)"],
] as const;

/** Timeline progression: warm friction → structured clarity */
export const timelineNodeAccent = [
  "var(--signal-terracotta)",
  "var(--signal-rust)",
  "var(--signal-amber)",
  "var(--signal-sand)",
  "var(--signal-sand)",
  "var(--signal-sage)",
  "var(--signal-olive)",
  "var(--signal-teal-sage)",
] as const;
