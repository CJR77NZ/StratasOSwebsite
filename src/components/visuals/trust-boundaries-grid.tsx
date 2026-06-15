import Link from "next/link";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";

const does = [
  "Surface communication risk signals.",
  "Show which buildings need attention.",
  "Recommend next actions with source-backed context.",
  "Draft manager-reviewed replies.",
  "Preserve defensible issue records.",
  "Link responses and records to source communications.",
  "Show setup and analysis coverage honestly.",
];

const doesNot = [
  "Provide legal advice.",
  "Predict tribunal outcomes.",
  "Automatically send replies.",
  "Score manager performance.",
  "Replace property managers.",
  "Guarantee dispute prevention.",
  "Claim full mailbox analysis unless true.",
];

function BoundaryList({
  items,
  variant,
}: {
  items: string[];
  variant: "does" | "doesNot";
}) {
  return (
    <ul className="space-y-3.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed">
          <span
            className={cn(
              "mt-2 h-1 w-1 shrink-0 rounded-full",
              variant === "does" ? "bg-ink/50" : "bg-border",
            )}
            aria-hidden="true"
          />
          <span className={variant === "does" ? "text-ink-soft" : "text-muted"}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function TrustBoundariesGrid({ showLink = true }: { showLink?: boolean }) {
  return (
    <div className="space-y-8">
      <div id="trust-principles" className="grid scroll-mt-28 gap-5 md:grid-cols-2 md:scroll-mt-24">
        <div className="rounded-2xl border border-border/60 bg-elevated p-6 shadow-soft md:p-7">
          <h3 className="text-sm font-semibold text-ink">StrataOS does</h3>
          <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">
            Source-backed recommendations and human-controlled action.
          </p>
          <div className="mt-6 border-t border-border/50 pt-6">
            <BoundaryList items={does} variant="does" />
          </div>
        </div>
        <div className="rounded-2xl border border-border/50 bg-surface/80 p-6 md:p-7">
          <h3 className="text-sm font-semibold text-ink">StrataOS does not</h3>
          <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">
            Stated plainly — boundaries you can rely on.
          </p>
          <div className="mt-6 border-t border-border/50 pt-6">
            <BoundaryList items={doesNot} variant="doesNot" />
          </div>
        </div>
      </div>
      {showLink ? (
        <Link
          href={siteConfig.trustPrinciplesHref}
          className="inline-flex text-sm font-medium text-ink underline-offset-4 transition-opacity hover:opacity-75 hover:underline"
        >
          Read our trust principles
        </Link>
      ) : null}
    </div>
  );
}
