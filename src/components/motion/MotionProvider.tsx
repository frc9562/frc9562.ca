"use client";

import { domMax, LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { ease } from "@/lib/motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.9, ease: ease.outExpo }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
