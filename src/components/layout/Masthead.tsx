"use client";

import { ArrowRight } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { lockPageScroll } from "@/components/shared/scrollLock";
import { contact, navLinks } from "@/content/site";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Masthead() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: close on navigation
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const unlockScroll = lockPageScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  // One persistent underline, positioned by the active link's offset inside the nav list.
  // Offsets are relative to the (fixed) header, so a scroll reset on navigation can't
  // make the line fly in from wherever the page used to be.
  const listRef = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState<{ x: number; w: number; ready: boolean } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const active = listRef.current?.querySelector<HTMLElement>("[data-active='true']");
      setBar((prev) =>
        active ? { x: active.offsetLeft, w: active.offsetWidth, ready: prev !== null } : null,
      );
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 border-b border-line bg-ink/80 backdrop-blur-md transition-opacity duration-500",
            scrolled && !open ? "opacity-100" : "opacity-0",
          )}
        />
        <div className="relative mx-auto flex h-18 max-w-[90rem] items-center justify-between px-6 md:h-20 md:px-12 lg:px-20">
          <Link href="/" className="flex items-center gap-4" aria-label="Royal Robotics home">
            <Image
              src="/images/branding/logo-full.png"
              alt="Royals 9562"
              width={1200}
              height={400}
              priority
              sizes="140px"
              className="h-8 w-auto md:h-9"
            />
            <span aria-hidden className="hidden h-6 w-px bg-bone/20 md:block" />
            <span className="kicker hidden text-stone md:block">FRC · Team 9562</span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul ref={listRef} className="relative flex items-center gap-10">
              {navLinks.map((l) => (
                <li key={l.href} data-active={isActive(l.href)}>
                  <Link
                    href={l.href}
                    className={cn(
                      "kicker transition-colors duration-500",
                      isActive(l.href) ? "text-bone" : "text-bone/60 hover:text-bone",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <m.span
                aria-hidden
                className="pointer-events-none absolute left-0 -bottom-2 h-px w-px origin-left bg-red"
                initial={false}
                animate={
                  bar ? { x: bar.x, scaleX: bar.w, opacity: 1 } : { opacity: 0 }
                }
                transition={
                  bar?.ready
                    ? { duration: 0.6, ease: ease.outExpo, opacity: { duration: 0.3 } }
                    : { duration: 0 }
                }
              />
            </ul>
          </nav>

          <div className="flex items-center gap-6">
            <Link
              href="/donate"
              className="group hidden items-center gap-2 rounded-full bg-red px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-red-deep sm:inline-flex"
            >
              Support us
              <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative grid h-10 w-10 place-items-center lg:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <m.span
                className="absolute h-px w-6 bg-bone"
                animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                transition={{ duration: 0.45, ease: ease.outExpo }}
              />
              <m.span
                className="absolute h-px w-6 bg-bone"
                animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
                transition={{ duration: 0.45, ease: ease.outExpo }}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pt-28 pb-10 md:px-12 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            transition={{ duration: 0.5, ease: ease.outExpo }}
          >
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {[{ href: "/", label: "Home" }, ...navLinks].map((l, i) => (
                  <li key={l.href} className="overflow-hidden">
                    <m.div
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.9, ease: ease.outExpo, delay: 0.08 * i + 0.1 }}
                    >
                      <Link
                        href={l.href}
                        className={cn(
                          "type-display block py-1 text-[clamp(3rem,14vw,6rem)] leading-[1.02]",
                          pathname === l.href ? "text-red" : "text-bone",
                        )}
                      >
                        {l.label}
                      </Link>
                    </m.div>
                  </li>
                ))}
              </ul>
            </nav>
            <m.div
              className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <p className="kicker text-stone">Milton, Ontario</p>
              <a href={contact.phoneHref} className="kicker text-bone">
                {contact.phone}
              </a>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
