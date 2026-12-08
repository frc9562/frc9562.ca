"use client";

import { type ElementType, type ReactNode, useRef } from "react";
import { gsapEase, MQ } from "@/lib/motion";
import { gsap, SplitText, useGSAP } from "./gsap";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  /** Play on mount (above the fold) instead of when scrolled into view. */
  immediate?: boolean;
};

/** Headline whose lines slide up from behind a mask (the signature reveal). */
export function MaskLines({ as: Tag = "h2", children, className, id, delay = 0, immediate = false }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "mask-line",
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { visibility: "visible" });
            return gsap.from(self.lines, {
              yPercent: 115,
              duration: 1.3,
              ease: gsapEase.outExpo,
              stagger: 0.12,
              delay,
              scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
            });
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} data-mask="" className={className}>
      {children}
    </Tag>
  );
}
