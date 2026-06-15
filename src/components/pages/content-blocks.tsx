import { cn } from "@/lib/cn";

type ContentSectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  tone?: "default" | "tinted" | "warm" | "elevated";
  className?: string;
};

const toneClass = {
  default: "bg-surface border-t border-border/40",
  tinted: "bg-surface-tinted border-t border-border/30",
  warm: "bg-surface-warm border-t border-border/30",
  elevated: "bg-elevated border-t border-border/30",
};

export function ContentSection({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  tone = "default",
  className,
}: ContentSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-[6.75rem] py-14 md:scroll-mt-[4.25rem] md:py-16",
        toneClass[tone],
        className,
      )}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <header className="max-w-2xl">
          {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
          <h2 className="text-[1.625rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink md:text-[2rem]">
            {title}
          </h2>
          {subtitle ? (
            <p className="section-lead mt-4 max-w-2xl">{subtitle}</p>
          ) : null}
        </header>
        <div className="mt-8 md:mt-10">{children}</div>
      </div>
    </section>
  );
}

type ItemGridProps = {
  items: Array<{ title: string; copy?: string }>;
  columns?: 2 | 3;
};

export function ItemGrid({ items, columns = 2 }: ItemGridProps) {
  return (
    <ul
      className={cn(
        "grid gap-4",
        columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2",
      )}
    >
      {items.map((item) => (
        <li key={item.title} className="panel-inset p-5 md:p-6">
          <h3 className="text-[0.9375rem] font-semibold tracking-tight text-ink">
            {item.title}
          </h3>
          {item.copy ? (
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.copy}</p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

type SimpleListProps = {
  items: string[];
  variant?: "bullet" | "plain";
};

export function SimpleList({ items, variant = "bullet" }: SimpleListProps) {
  return (
    <ul className="space-y-2.5 text-sm leading-relaxed text-muted">
      {items.map((item) => (
        <li
          key={item}
          className={cn(variant === "bullet" && "flex gap-3 border-l border-border pl-4")}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

type StepListProps = {
  steps: string[];
};

export function StepList({ steps }: StepListProps) {
  return (
    <ol className="space-y-4">
      {steps.map((step, index) => (
        <li key={step} className="flex gap-4 border-l border-border pl-5">
          <span className="text-sm font-semibold tabular-nums text-muted">{index + 1}</span>
          <span className="text-sm leading-relaxed text-ink-soft">{step}</span>
        </li>
      ))}
    </ol>
  );
}

type DetailedStep = {
  title: string;
  copy: string;
};

type DetailedStepListProps = {
  steps: DetailedStep[];
};

export function DetailedStepList({ steps }: DetailedStepListProps) {
  return (
    <ol className="space-y-6">
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-4 border-l border-border pl-5">
          <span className="text-sm font-semibold tabular-nums text-muted">{index + 1}</span>
          <div>
            <h3 className="text-sm font-semibold text-ink">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.copy}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

type ChecklistProps = {
  items: string[];
};

export function Checklist({ items }: ChecklistProps) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
          <span
            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--signal-sage)]"
            aria-hidden="true"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

type DefinitionListProps = {
  items: Array<{ term: string; definition: string }>;
};

export function DefinitionList({ items }: DefinitionListProps) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.term}
          className="rounded-xl border border-border/55 bg-elevated/80 px-4 py-4 sm:px-5"
        >
          <dt className="text-sm font-semibold text-ink">{item.term}</dt>
          <dd className="mt-1.5 text-sm leading-relaxed text-muted">{item.definition}</dd>
        </div>
      ))}
    </dl>
  );
}
