import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { navLinks, siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-surface/85 backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 px-6 md:px-8">
        <Link
          href="/"
          className="shrink-0 text-sm font-semibold tracking-tight text-ink transition-opacity hover:opacity-80"
        >
          {siteConfig.name}
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <ButtonLink href={siteConfig.pilotApplyHref} className="shrink-0 px-4 py-2 text-[0.8125rem]">
          Apply for pilot
        </ButtonLink>
      </div>
      <nav
        className="flex gap-5 overflow-x-auto border-t border-border/30 px-6 py-2.5 lg:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Primary mobile"
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="shrink-0 text-[0.8125rem] text-muted transition-colors hover:text-ink"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
