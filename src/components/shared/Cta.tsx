import { ArrowRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "text";
  className?: string;
};

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

/** Pill buttons and text links. The arrow slides on hover. */
export function Cta({ href, children, variant = "solid", className }: Props) {
  const external = isExternal(href);
  const Arrow = external && href.startsWith("http") ? ArrowUpRight : ArrowRight;
  const base = "group inline-flex items-center gap-2.5 text-sm font-medium";
  const styles = {
    solid: "rounded-full bg-red px-6 py-3.5 text-white transition-colors duration-300 hover:bg-red-deep",
    outline:
      "rounded-full border border-bone/20 px-6 py-3.5 text-bone transition-colors duration-300 hover:border-bone/60",
    text: "py-1 text-bone",
  }[variant];

  const content = (
    <>
      <span className={variant === "text" ? "link-line" : undefined}>{children}</span>
      <Arrow
        aria-hidden
        className="size-4 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-0.5"
      />
    </>
  );

  return external ? (
    <a
      href={href}
      className={cn(base, styles, className)}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  ) : (
    <Link href={href} className={cn(base, styles, className)}>
      {content}
    </Link>
  );
}

/** Mono section marker, e.g. "(02) Sub-teams". */
export function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("kicker flex items-center gap-3 text-stone", className)}>
      <span>{children}</span>
    </p>
  );
}

/** Small rounded icon tile (the Resend-style building block). */
export function IconTile({ icon: Icon, className, size = "md" }: { icon: LucideIcon; className?: string; size?: "sm" | "md" | "lg" }) {
  const dims = { sm: "size-9 rounded-lg [&>svg]:size-4", md: "size-11 rounded-xl [&>svg]:size-5", lg: "size-14 rounded-2xl [&>svg]:size-6" }[size];
  return (
    <span
      aria-hidden
      className={cn("inline-grid shrink-0 place-items-center border border-line bg-ink-2 text-bone", dims, className)}
    >
      <Icon strokeWidth={1.6} />
    </span>
  );
}
