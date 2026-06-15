const items = [
  "Finds risky buildings",
  "Explains why they need attention",
  "Recommends next actions and draft replies",
  "Preserves the issue record",
] as const;

export function WhatStrataOSDoesStrip() {
  return (
    <section
      aria-label="What you get from StrataOS"
      className="border-b border-border/35 bg-surface-tinted/80"
    >
      <div className="mx-auto max-w-6xl px-6 py-5 md:px-8 md:py-6">
        <p className="eyebrow mb-3">Live portfolio risk brief</p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li
              key={item}
              className="flex gap-3 border-l border-border/70 pl-4 text-sm leading-snug text-ink-soft"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
