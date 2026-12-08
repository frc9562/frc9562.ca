"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { MQ } from "@/lib/motion";
import { gsap, ScrollTrigger } from "./gsap";

let lenis: Lenis | null = null;

/** Pause / resume page scrolling (used by full-screen overlays). */
export function setScrollLocked(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/**
 * Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync.
 * Desktop pointers only, and never when the user prefers reduced motion:
 * touch devices already have good native momentum scrolling.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const motionOk = window.matchMedia(MQ.motion).matches;
    if (!fine || !motionOk) return;

    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      anchors: { offset: -80 },
    });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // New page: jump to the top and re-measure every trigger once fonts are in.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs per route
  useEffect(() => {
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, [pathname]);

  return null;
}
