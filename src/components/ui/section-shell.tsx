import { cn } from "@/lib/cn";

export type SectionTone = "default" | "tinted" | "warm" | "elevated" | "dark";

type SectionShellProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
  headerClassName?: string;
  tone?: SectionTone;
  /** Tighter vertical rhythm for homepage sections */
  compact?: boolean;
};

const toneStyles: Record<SectionTone, string> = {
  default: "border-t border-border/40 bg-surface",
  tinted: "border-t border-border/30 bg-surface-tinted",
  warm: "border-t border-border/30 bg-surface-warm",
  elevated:
    "border-t border-border/30 bg-elevated shadow-[inset_0_1px_0_0_rgb(255_252_249/0.9)]",
  dark: "section-dark-glow border-t border-white/[0.06] text-on-dark",
};

export function SectionShell({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className,
  headerClassName,
  tone = "default",
  compact = true,
}: SectionShellProps) {
  const isDark = tone === "dark";

  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-[6.75rem] md:scroll-mt-[4.25rem]",
        compact ? "py-16 md:py-20" : "py-24 md:py-32",
        toneStyles[tone],
        className,
      )}
    >
      {tone === "dark" ? (
        <>
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_15%_60%,rgb(182_92_74/0.08),transparent_55%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_85%_30%,rgb(110_142_139/0.1),transparent_55%)]"
            aria-hidden="true"
          />
        </>
      ) : null}

      <div className="relative mx-auto w-full max-w-6xl px-6 md:px-8">
        <header className={cn("max-w-2xl", headerClassName)}>
          {eyebrow ? (
            <p className={cn("mb-4", isDark ? "eyebrow-on-dark" : "eyebrow")}>{eyebrow}</p>
          ) : null}
          <h2
            className={cn(
              "text-[1.875rem] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[2.375rem]",
              isDark ? "text-on-dark" : "text-ink",
            )}
          >
            {title}
          </h2>
          {subtitle ? (
            <p
              className={cn(
                "mt-5 max-w-2xl",
                isDark ? "section-lead-on-dark" : "section-lead",
              )}
            >
              {subtitle}
            </p>
          ) : null}
        </header>
        {children ? (
          <div className={cn(compact ? "mt-10 md:mt-12" : "mt-14 md:mt-16")}>{children}</div>
        ) : null}
      </div>
    </section>
  );
}
