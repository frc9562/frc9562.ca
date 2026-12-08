"use client";

import { type ElementType, type ReactNode, useRef } from "react";
import { gsapEase, MQ } from "@/lib/motion";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";

type Props = { as?: ElementType; children: ReactNode; className?: string; id?: string };

/**
 * Children marked with `data-reveal` fade up together as they enter the
 * viewport (ScrollTrigger.batch: one trigger per item, callbacks grouped).
 */
export function Reveal({ as: Tag = "div", children, className, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", ref.current);
      if (!items.length) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.set(items, { y: 32 });
        ScrollTrigger.batch(items, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 1.1,
              ease: gsapEase.outExpo,
              stagger: 0.12,
              overwrite: true,
            }),
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
