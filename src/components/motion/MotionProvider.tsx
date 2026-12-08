"use client";

import { domMax, LazyMotion, MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import { ease } from "@/lib/motion";
import { ScrollTrigger } from "./gsap";

export function MotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // biome-ignore lint/correctness/useExhaustiveDependencies: refresh after each navigation
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, [pathname]);

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.9, ease: ease.outExpo }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
