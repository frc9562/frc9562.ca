"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { ease } from "@/lib/motion";

/** Enter-only route transition: never delays navigation. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0, transitionEnd: { transform: "none" } }}
      transition={{ duration: 0.8, ease: ease.outExpo }}
    >
      {children}
    </m.div>
  );
}
