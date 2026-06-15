import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium transition-[background-color,border-color,box-shadow,transform] duration-200",
        variant === "primary" &&
          "bg-ink text-surface shadow-soft hover:bg-ink-soft active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        variant === "secondary" &&
          "border border-border bg-elevated text-ink shadow-soft hover:border-signal-sage/35 hover:bg-[var(--signal-sage-tint)] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-olive/50",
        className,
      )}
    >
      {children}
    </Link>
  );
}
